// Clinic details and facts shared by both languages. Wording lives in content.js.
export const clinic = {
  phone: '0310 3990233',
  phoneIntl: '923103990233',
  tiktok: 'https://www.tiktok.com/@happy.kids.clinic3',
  tiktokEmbed: 'https://www.tiktok.com/embed/@happy.kids.clinic3',
  youtube: 'https://www.youtube.com/@happykidsclinickarachi',
  facebook: '', // paste the Facebook page link here and it appears in the footer
  hours: { en: '', ur: '' }, // e.g. en: 'Mon to Sat, 5 pm to 10 pm'
};

export const whatsapp = (text) => `https://wa.me/${clinic.phoneIntl}?text=${encodeURIComponent(text)}`;
export const link = (lang, path) => (lang === 'ur' ? `/ur${path}` : path);

export const serviceStyle = {
  consultation: ['blue', 'steth'], checkup: ['coral', 'heart'], nebulizing: ['sky', 'cloud'], phototherapy: ['yellow', 'sun'],
  weight: ['green', 'scale'], bp: ['purple', 'pulse'], sugar: ['coral', 'drop'], pharmacy: ['teal', 'pill'],
};

export const guideStyle = {
  fever: ['coral', 'Zx8dPe0B4qI'], cough: ['blue', 'zQzZu6Fcv88'], 'loose-motions': ['yellow', '6Jrkd1l6I4M'],
  jaundice: ['green', 'fVFANhiAZBQ'], crying: ['purple', '1vvoXOMdAuQ'],
};

export const videos = [
  { id: 'OfKbFp7wWAw', topic: 'clinic', en: 'Take a look inside Happy Kids Clinic', ur: 'ہیپی کڈز کلینک کو اندر سے دیکھیں' },
  { id: 'lPcSq6jjOMg', topic: 'clinic', en: 'Our free Sunday medical camp', ur: 'اتوار کو ہمارا فری میڈیکل کیمپ' },
  { id: 'U0zck357Zps', topic: 'fever', en: 'Winter virus: easing a fever safely at home', ur: 'ونٹر وائرس: گھر پر محفوظ طریقے سے بخار کم کریں' },
  { id: 'zQzZu6Fcv88', topic: 'cough', en: '4 danger signs of pneumonia', ur: 'بچوں میں نمونیا کی 4 خطرناک علامات' },
  { id: 'fVFANhiAZBQ', topic: 'newborn', en: 'Why newborns get jaundice', ur: 'نوزائیدہ بچوں میں پیلیا کیوں ہوتا ہے؟' },
  { id: '0cUbpE6fbvo', topic: 'food', en: 'Not gaining weight? 4 foods to give', ur: 'بچے کا وزن نہیں بڑھ رہا؟ یہ 4 غذائیں دیں' },
  { id: '9C5Ac19MLDg', topic: 'habits', en: 'Two years old and not talking? 3 habits to change', ur: '2 سال کا بچہ کیوں خاموش ہے؟ یہ 3 عادتیں بدلیں' },
  { id: '_Eb3UES0qA8', topic: 'fever', en: 'The right way to sponge a child with fever', ur: 'بخار میں اسپنجنگ کا صحیح طریقہ' },
  { id: 'Zx8dPe0B4qI', topic: 'fever', en: 'Your child has a fever. What now?', ur: 'بچے کو بخار ہے؟ کیا کریں؟' },
  { id: 'BFN54K-XTSY', topic: 'newborn', en: 'Should newborns have honey or ghutti?', ur: 'کیا نوزائیدہ بچے کو شہد یا گھٹی دینی چاہیے؟' },
  { id: '1vvoXOMdAuQ', topic: 'newborn', en: 'Crying for hours every day? About colic', ur: 'کیا آپ کا بچہ روز 2 سے 3 گھنٹے روتا ہے؟' },
  { id: 'Fgbzu2myjKk', topic: 'newborn', en: 'Is surma safe for children’s eyes?', ur: 'کیا بچوں کی آنکھوں میں سُرمہ لگانا محفوظ ہے؟' },
  { id: '9cDw4FxAa78', topic: 'newborn', en: 'A common mistake with baby wipes', ur: 'بیبی وائپس کے استعمال میں عام غلطی' },
  { id: 'RFSrIY55Mu4', topic: 'cough', en: 'Winter cough: 4 big mistakes', ur: 'سردیوں میں بچوں کی کھانسی: 4 بڑی غلطیاں' },
  { id: 'j3lQ1RLCoWQ', topic: 'cough', en: 'Nebulizer not helping? 9 mistakes to avoid', ur: 'نیبولائزر سے فائدہ نہیں ہو رہا؟ یہ 9 غلطیاں نہ کریں' },
  { id: '32wCMRAFYo4', topic: 'cough', en: 'Can you reuse a nebulizer mask?', ur: 'کیا نیبولائزر ماسک دوبارہ استعمال کر سکتے ہیں؟' },
  { id: 'ErrTfydSc4Y', topic: 'cough', en: 'Using nasal drops the wrong way', ur: 'ناک کے قطروں کا غلط استعمال' },
  { id: '9Idc-ql7Wac', topic: 'cough', en: 'When not to bathe a child with a cold', ur: 'نزلہ کھانسی میں بچے کو کس وقت نہ نہلائیں؟' },
  { id: '6Jrkd1l6I4M', topic: 'food', en: 'What to do about loose motions', ur: 'بچے کو دست ہیں؟ کیا کریں؟' },
  { id: '5QvY3ru9ovs', topic: 'food', en: 'What a little tea does to your child', ur: 'تھوڑی سی چائے بچے کے ساتھ کیا کرتی ہے؟' },
  { id: 'A0NtAvlll5I', topic: 'food', en: 'Not growing taller? 4 things to check', ur: 'بچے کا قد نہیں بڑھ رہا؟ یہ 4 چیزیں دیکھیں' },
  { id: '0jIh1guZwnA', topic: 'habits', en: 'Ending the mobile phone habit', ur: 'بچوں میں موبائل کی عادت کیسے ختم کریں؟' },
  { id: 'XPfQag0ZtMg', topic: 'habits', en: 'Morning mistakes that leave children tired and cranky', ur: 'بچے کو سست اور چڑچڑا بنانے والی صبح کی غلطیاں' },
  { id: 'MtO5A6H9pSM', topic: 'habits', en: 'Protecting children when the weather changes', ur: 'بدلتے موسم میں بچوں کی حفاظت' },
];

// Government of Pakistan EPI schedule (epi.gov.pk, 2023 poster). Names are in content.js, same order.
export const vaccineTiming = [{ days: 0 }, { days: 42 }, { days: 70 }, { days: 98 }, { months: 9 }, { months: 15 }];
