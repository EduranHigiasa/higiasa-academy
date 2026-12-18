/** Resume el agente de usuario a «Navegador · Sistema», sin versión detallada ni datos de huella del dispositivo. */
export function summarizeUserAgent(ua: string | null | undefined): string {
  const s = ua ?? "";
  const browser =
    /Edg\//.test(s) ? "Edge" :
    /OPR\/|Opera/.test(s) ? "Opera" :
    /Firefox\//.test(s) ? "Firefox" :
    /SamsungBrowser\//.test(s) ? "Samsung Internet" :
    /Chrome\/|CriOS\//.test(s) ? "Chrome" :
    /Safari\//.test(s) ? "Safari" : "Otro navegador";
  const os =
    /Android/.test(s) ? "Android" :
    /iPhone|iPad|iPod/.test(s) ? "iOS" :
    /Windows/.test(s) ? "Windows" :
    /Mac OS X|Macintosh/.test(s) ? "macOS" :
    /Linux/.test(s) ? "Linux" : "Otro sistema";
  return `${browser} · ${os}`;
}
