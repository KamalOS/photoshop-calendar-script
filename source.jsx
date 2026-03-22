app.activeDocument.close(SaveOptions.DONOTSAVECHANGES)

// Functions
function daysInMonth(month, year) {
    return 32 - new Date(year, month, 32).getDate()
}

function makeDay(day) {
    if (day < 10)
        day = "0" + day
    return day + "    "
}

function pixelUnit(number) {
    return new UnitValue(number + 'px')
}

// Doc attrs
var w = pixelUnit(1280)
var h = pixelUnit(800)
var resolution = 72
var docName = "PSScriptCalendar"
var year = 2023

// Color scheme
var normalColor = new SolidColor()
    normalColor.rgb.hexValue = "ffffff"
var highlightColor = new SolidColor()
    highlightColor.rgb.hexValue = "a4b1d1"
var backColor = new SolidColor()
    backColor.rgb.hexValue = "1b4392"
    
// Define vars
var monthHeader = "M      T      W      T      F      S      \r\r"
var sundayHeader = "S\r\r"
var firstIndent = "         "
var months = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"]

// Creae the doc
var doc = app.documents.add(w, h, resolution, docName, NewDocumentMode.RGB)

doc.selection.selectAll()
doc.selection.fill(backColor)
doc.selection.deselect()

// Select back image
// var file = app.openDialog()
var file = new File("~/Desktop/pscripting/calendar/assets/background.jpg")
app.load(file)
var backFile = app.activeDocument
backFile.resizeImage(w, h)
backFile.selection.selectAll()
backFile.selection.copy()
backFile.close(SaveOptions.DONOTSAVECHANGES)
doc.paste()
doc.layers[0].name = "BackgroundImage"

for (var currentMonth = 0; currentMonth < 12; currentMonth++) {
    var x = currentMonth % 4
    var y = Math.floor(currentMonth / 4)

    var group = doc.layerSets.add()
    group.name = months[currentMonth]
    
    var monthName = group.artLayers.add()
    monthName.kind = LayerKind.TEXT
    monthName.name = months[currentMonth]
    monthName.textItem.color = normalColor
    monthName.textItem.size = pixelUnit(24)
    monthName.textItem.kind = TextType.PARAGRAPHTEXT
    monthName.textItem.justification = Justification.RIGHT
    monthName.textItem.height = pixelUnit(35)
    monthName.textItem.width = pixelUnit(145)
    monthName.textItem.contents = months[currentMonth]
    monthName.rotate(-90)
    monthName.textItem.position = new Array(pixelUnit(55+300*x), pixelUnit(200+210*y))
    
    var days = group.artLayers.add()
    days.kind = LayerKind.TEXT
    days.name = "Days"
    days.textItem.justification = Justification.LEFT
    days.textItem.color = normalColor
    days.textItem.size = pixelUnit(18)
    days.textItem.position = new Array(pixelUnit(10+85+300*x), pixelUnit(70+210*y))

    var sundays = group.artLayers.add()
    sundays.kind = LayerKind.TEXT
    sundays.name = "Sundays"
    sundays.textItem.justification = Justification.LEFT
    sundays.textItem.color = highlightColor
    sundays.textItem.size = pixelUnit(18)
    sundays.textItem.position = new Array(pixelUnit(10+287+300*x), pixelUnit(70+210*y))

    var text = monthHeader
    var textSun = sundayHeader

    var startDate = new Date(year, currentMonth, 1)
    var n = startDate.getDay()
    
    var dayIndex = 0
    for (dayIndex = 0; dayIndex < n-1; dayIndex++) {
        text += firstIndent
    }
    
    var dayNumber = 1
    while(dayNumber <= daysInMonth(currentMonth, year)) {
        if (dayIndex == 6) {
            textSun += makeDay(dayNumber) + "\r"
            if (dayNumber == 1) {
                text += "\r"
            }
        }
        else {
            text += makeDay(dayNumber)
            if (dayIndex == 5) {
                text += "\r"
            }
        }
        dayIndex++
        dayNumber++
        if (dayIndex == 7) {
            dayIndex = 0
        }
    }

    days.textItem.contents = text
    sundays.textItem.contents = textSun
}

// Yhe year number layer
var yearLayer = doc.artLayers.add()
yearLayer.kind = LayerKind.TEXT
yearLayer.name = String(year)
yearLayer.textItem.contents = String(year)
yearLayer.textItem.size = pixelUnit(72)
yearLayer.textItem.color = highlightColor
yearLayer.textItem.position = [pixelUnit(1050), pixelUnit(730)]

// The bottom line
var line = doc.artLayers.add()
line.name = "Line"
var region = [[80,729], [1000,729], [1000,730], [80,730]]
doc.selection.select(region)
doc.selection.fill(normalColor)
doc.selection.deselect()
