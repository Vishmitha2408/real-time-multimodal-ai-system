import { Translate } from '@google-cloud/translate/build/src/v2';

const translate = new Translate({ key: process.env.NEXT_PUBLIC_GOOGLE_TRANSLATE_KEY });

export async function translateText(text: string, targetLang = 'hi') {
  const [translation] = await translate.translate(text, targetLang);
  return translation;
}
