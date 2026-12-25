/* Initial language: saved choice, then browser languages, then timezone. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.InfoBIMLang = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  var SUPPORTED = { pt: true, en: true, es: true };

  var PT_ZONES = {
    "America/Sao_Paulo": true,
    "America/Fortaleza": true,
    "America/Recife": true,
    "America/Bahia": true,
    "America/Belem": true,
    "America/Manaus": true,
    "America/Cuiaba": true,
    "America/Porto_Velho": true,
    "America/Boa_Vista": true,
    "America/Rio_Branco": true,
    "America/Noronha": true,
    "America/Araguaina": true,
    "America/Maceio": true,
    "America/Campo_Grande": true,
    "America/Santarem": true,
    "America/Eirunepe": true,
    "Europe/Lisbon": true,
    "Atlantic/Azores": true,
    "Atlantic/Madeira": true,
    "Africa/Luanda": true,
    "Africa/Maputo": true
  };

  var ES_ZONES = {
    "Europe/Madrid": true,
    "Atlantic/Canary": true,
    "America/Mexico_City": true,
    "America/Cancun": true,
    "America/Merida": true,
    "America/Monterrey": true,
    "America/Mazatlan": true,
    "America/Chihuahua": true,
    "America/Bahia_Banderas": true,
    "America/Hermosillo": true,
    "America/Ojinaga": true,
    "America/Matamoros": true,
    "America/Ciudad_Juarez": true,
    "America/Tijuana": true,
    "America/Bogota": true,
    "America/Lima": true,
    "America/Santiago": true,
    "America/Buenos_Aires": true,
    "America/Caracas": true,
    "America/La_Paz": true,
    "America/Asuncion": true,
    "America/Montevideo": true,
    "America/Guayaquil": true,
    "America/Havana": true,
    "America/Panama": true,
    "America/Costa_Rica": true,
    "America/Guatemala": true,
    "America/El_Salvador": true,
    "America/Tegucigalpa": true,
    "America/Managua": true,
    "America/Santo_Domingo": true,
    "America/Puerto_Rico": true
  };

  function primarySubtag(tag) {
    if (!tag || typeof tag !== "string") return "";
    return tag.toLowerCase().split(/[-_]/)[0];
  }

  function langFromLanguages(languages) {
    var list = languages || [];
    for (var i = 0; i < list.length; i++) {
      var primary = primarySubtag(list[i]);
      if (SUPPORTED[primary]) return primary;
    }
    return "";
  }

  function langFromTimeZone(timeZone) {
    if (!timeZone || typeof timeZone !== "string") return "en";
    if (PT_ZONES[timeZone]) return "pt";
    if (timeZone.indexOf("America/Argentina/") === 0) return "es";
    if (timeZone.indexOf("America/Mexico") === 0 || ES_ZONES[timeZone]) return "es";
    return "en";
  }

  function chooseInitialLang(input) {
    var saved = input && input.saved;
    if (SUPPORTED[saved]) return saved;
    var fromBrowser = langFromLanguages(input && input.languages);
    if (fromBrowser) return fromBrowser;
    return langFromTimeZone(input && input.timeZone);
  }

  return {
    chooseInitialLang: chooseInitialLang,
    langFromLanguages: langFromLanguages,
    langFromTimeZone: langFromTimeZone
  };
});
