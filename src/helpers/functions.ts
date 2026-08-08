export const generateRandomString = (num = 10) => {
  const characters ='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
  const charactersLength = characters.length;
  let result = ''
  for ( let i = 0; i < num; i++ ) {
      result += characters.charAt(Math.floor(Math.random() * charactersLength));
  }
  return result;
};

export const parseEncodedString = (encodedString: string) => {
  if (!encodedString.includes('%')) {
    return encodedString; // Devuelve el texto original si no contiene '%'
  }

  const parsedString = encodedString.replace(/%20/g, ' ').replace(/%ED/g, 'í').replace(/%E9/g, 'é').replace(/%F1/g, 'ñ').replace(/%F3/, 'ó').replace(/%E1/g, 'á').replace(/%FA/g, 'ú').replace(/%D3/g, 'Ó').replace(/%C1/g, 'Á');
  return parsedString;
}


export const parseDniString = (dniString: string) => {
  let dniFormatted = dniString;
  if (dniString.includes('(V-)')) {
    dniFormatted = dniString.replace('(V-)', 'V-');
  }
  if (dniString.includes('(E-)')) {
    dniFormatted = dniString.replace('(E-)', 'E-');
  }
  if (dniString.includes('(J-)')) {
    dniFormatted = dniString.replace('(J-)', 'J-');
  }
  if (dniString.includes('(P-)')) {
    dniFormatted = dniString.replace('(P-)', 'P-');
  }
  if (dniString.includes('(G-)')) {
    dniFormatted = dniString.replace('(G-)', 'G-');
  }
  if (dniString.includes('undefined')) {
    dniFormatted = dniString.replace('undefined', 'V-');
  }
  return dniFormatted;
}

export const decodeString = (url: string) => {
	const len     = url.length;
	let backlen = len;
	
	let newStr  = "";
	let frag    = "";
	let encurl  = "";
	
	
	while (backlen > 0)
	{
		const lastpercent = url.lastIndexOf("%");
		if (lastpercent != -1) // we found a % char. Need to handle
		{
			// everything *after* the %
			frag = url.substring(lastpercent+1,url.length);
			// re-assign url to everything *before* the %
			url  = url.substring(0,lastpercent);
			if (frag.length >= 2) // end contains unencoded
			{
				//  alert ("frag is greater than or equal to 2");
				encurl = frag.substring(0,2);
				newStr = frag.substring(2,frag.length) + newStr;
				//convert the char here. for now it just doesn't add it.
				if ("01234567890abcdefABCDEF".indexOf(encurl.substring(0,1)) != -1 &&
				"01234567890abcdefABCDEF".indexOf(encurl.substring(1,2)) != -1)
				{
					encurl = String.fromCharCode(parseInt(encurl, 16)); // hex to base 10
					newStr = encurl + newStr; // prepend the char in
				}
				// if so, convert. Else, ignore it.
			}
			// adjust length of the string to be examined
			backlen = lastpercent;
			// alert ("backlen at the end of the found % if is: " + backlen);
		}
		else { newStr = url + newStr; backlen = 0; } // if there is no %, just leave the urlue as-is
	} // end while	
	
	return newStr;
	
}

export const createSlugByText = (text: string) => {
	if (!text) {
		return text;
	}
	return text.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
}