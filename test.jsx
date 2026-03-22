// Functions
function daysInMonth(month, year) {
    return 32 - new Date(year, month, 32).getDate()
}

function makeDay(day) {
    if (day < 10)
        day = "0" + day
    return day + "  "
}

// Doc attrs
// var w = new UnitValue('1280 px')
// var h = new UnitValue('800 px')
// var resolution = 72
// var docName = "PSScriptCalendar"
var year = 2023

// Color scheme
// var normalColor = new SolidColor()
//     normalColor.rgb.hexValue = "ffffff"
// var highlightColor = new SolidColor()
//     highlightColor.rgb.hexValue = "a4b1d1"
// var backColor = new SolidColor()
//     backColor.rgb.hexValue = "1b4392"
    
// Define vars
var monthHeader = "M   T   W   T   F   S   \n\n"
var sundayHeader = "S\n\n"
var firstIndent = "    "
var months = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"]

// Creae the doc
// var doc = app.documents.add(w, h, resolution, docName, NewDocumentMode.RGB)

// doc.selection.selectAll()
// doc.selection.fill(backColor)
// doc.selection.deselect()

// // Select back image
// // var file = app.openDialog()
// var file = new File("~/Desktop/pscripting/calendar/assets/background.jpg")
// app.load(file)
// var backFile = app.activeDocument
// backFile.resizeImage(w, h)
// backFile.selection.selectAll()
// backFile.selection.copy()
// backFile.close(SaveOptions.DONOTSAVECHANGES)
// doc.paste()
// doc.layers[0].name = "BackgroundImage"

for (var currentMonth = 0; currentMonth < 12; currentMonth++) {
    var x = currentMonth % 4
    var y = Math.floor(currentMonth / 4)

    // var group = doc.layerSets.add()
    // group.name = months[currentMonth]
    
    // var monthName = group.artLayers.add()
    // monthName.kind = LayerKind.TEXT
    // monthName.name = months[currentMonth]
    // monthName.textItem.color = normalColor
    // monthName.textItem.size = new UnitValue('24 pt')
    // monthName.textItem.kind = TextType.PARAGRAPHTEXT
    // monthName.textItem.justification = Justification.RIGHT
    // monthName.textItem.height = new UnitValue('35 px')
    // monthName.textItem.width = new UnitValue('145 px')
    // monthName.textItem.contents = months[currentMonth]
    // monthName.rotate(-90)
    // var posx = new UnitValue(55+300*x + 'px')
    // var posy = new UnitValue(200+(210*y) + 'px')
    // monthName.textItem.position = new Array(posx, posy)
    
    // var days = group.artLayers.add()
    // days.kind = LayerKind.TEXT
    // days.name = "Days"
    // days.textItem.justification = Justification.CENTER
    // days.textItem.color = normalColor
    // days.textItem.size = 18
    // days.textItem.position = new Array(85+(300*x), 70+(210*y))

    // var sundays = group.artLayers.add()
    // sundays.kind = LayerKind.TEXT
    // sundays.name = "Sundays"
    // sundays.textItem.justification = Justification.CENTER
    // sundays.textItem.color = highlightColor
    // sundays.textItem.size = 18
    // sundays.textItem.position = new Array(287+(300*x), 70+(210*y))

    var text = monthHeader
    var textSun = sundayHeader

    var startDate = new Date(year, currentMonth, 1)
    var n = startDate.getDay()

    for (var dayIndex = 0; dayIndex < n-1; dayIndex++)
        text += firstIndent
    
    var dayNumber = 1
    var numberOfDays = daysInMonth(currentMonth, year)
    while(dayNumber <= numberOfDays) {
        if (dayIndex == 0) {
            textSun += makeDay(dayNumber) + "\n"
            if (dayNumber == 1) {
                text += "\n"
            }
        }
        else {
            text += makeDay(dayNumber)
            if (dayIndex == 6)
                text += "\n"
        }
        dayIndex++
        dayNumber++
        if (dayIndex == 7) {
            dayIndex = 0
        }
    }
    console.log(text)
    console.log(textSun)
    break
    // days.textItem.contents = text
    // sundays.textItem.contents = textSun
}


