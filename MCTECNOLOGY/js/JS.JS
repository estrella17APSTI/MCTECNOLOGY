function doPost(e) {
  var sheet = SpreadsheetApp.openById("TU_ID_DE_HOJA").getSheetByName("Hoja1");
  var data = e.parameter;

  sheet.appendRow([
    new Date(),
    data.nombres,
    data.apellidos,
    data.correo,
    data.celular,
    data.programa
  ]);

  return ContentService.createTextOutput("Registro exitoso");
}


