export type KiranaStoreItemBilingual = {
  id: string;
  /** Display name in format: "Hindi (English)" */
  displayName: string;
};

export const splitBilingualDisplayName = (displayName: string) => {
  const match = displayName.match(/^(.*)\((.*)\)\s*$/);
  if (!match) {
    return { hindi: displayName.trim(), english: displayName.trim() };
  }

  return {
    hindi: match[1].trim(),
    english: match[2].trim(),
  };
};

/**
 * Bilingual item list for Kirana Store.
 * displayName format: "चीनी (Sugar)"
 *
 * Note: This is a broad, commonly sold Indian market (kirana) catalog.
 */
export const kiranaStoreItemsBilingual: KiranaStoreItemBilingual[] = [
  { id: '1', displayName: 'चीनी (Sugar)' },
  { id: '2', displayName: 'चावल (Rice)' },
  { id: '3', displayName: 'आटा (Wheat Flour)' },
  { id: '4', displayName: 'बेसन (Besan)' },
  { id: '5', displayName: 'रवा (Rava)' },
  { id: '6', displayName: 'सूजी (Semolina)' },
  { id: '7', displayName: 'अरहर दाल (Arhar Dal)' },
  { id: '8', displayName: 'तूर दाल (Toor Dal)' },
  { id: '9', displayName: 'मसूर दाल (Masoor Dal)' },
  { id: '10', displayName: 'मूंग दाल (Moong Dal)' },
  { id: '11', displayName: 'उड़द दाल (Urad Dal)' },
  { id: '12', displayName: 'चना (Chana)' },
  { id: '13', displayName: 'राजमा (Rajma)' },
  { id: '14', displayName: 'चना दाल (Chana Dal)' },
  { id: '15', displayName: 'हल्दी पाउडर (Turmeric Powder)' },
  { id: '16', displayName: 'लाल मिर्च (Red Chilli)' },
  { id: '17', displayName: 'धनिया पाउडर (Coriander Powder)' },
  { id: '18', displayName: 'जीरा (Cumin)' },
  { id: '19', displayName: 'सरसों (Mustard Seeds)' },
  { id: '20', displayName: 'गरम मसाला (Garam Masala)' },
  { id: '21', displayName: 'सरसों तेल (Mustard Oil)' },
  { id: '22', displayName: 'सूरजमुखी तेल (Sunflower Oil)' },
  { id: '23', displayName: 'तिल का तेल (Sesame Oil)' },
  { id: '24', displayName: 'नमक (Salt)' },
  { id: '25', displayName: 'सोयाबीन (Soybean)' },
  { id: '26', displayName: 'कॉफी (Coffee)' },
  { id: '27', displayName: 'सेवइ (Vermicelli)' },
  { id: '28', displayName: 'दूध (Milk)' },
  { id: '29', displayName: 'दही (Curd)' },
  { id: '30', displayName: 'मक्खन (Butter)' },
  { id: '31', displayName: 'घी (Ghee)' },
  { id: '32', displayName: 'कुरकुरे (Kurkure)' },
  { id: '33', displayName: 'चॉकलेट (Chocolate)' },
  { id: '34', displayName: 'मैदा (Maida)' },
  { id: '35', displayName: 'चाय पत्ती (Tea Leaves)' },
  { id: '36', displayName: 'काली मिर्च (Black Pepper)' },
  { id: '37', displayName: 'इलायची (Cardamom)' },
  { id: '38', displayName: 'दालचीनी (Cinnamon)' },
  { id: '39', displayName: 'लौंग (Cloves)' },
  { id: '40', displayName: 'बिस्किट (Cookies)' },
  { id: '41', displayName: 'बेकिंग पाउडर (Baking Powder)' },
  { id: '42', displayName: 'बेकिंग सोडा (Baking Soda)' },
  { id: '43', displayName: 'चूडा (Flattened Rice)' },
  { id: '44', displayName: 'बर्तन धोने का साबुन (Dishwash Soap)' },
  { id: '45', displayName: 'डिटर्जेंट पाउडर (Detergent Powder)' },
  { id: '46', displayName: 'कपड़ा धोने का साबुन (Laundry Soap)' },
  { id: '47', displayName: 'टूथपेस्ट (Toothpaste)' },
  { id: '48', displayName: 'साबुन (Soap)' },
  { id: '49', displayName: 'शैम्पू (Shampoo)' },
  { id: '50', displayName: 'गेहूँ (Wheat)' },
  { id: '51', displayName: 'आलू (Potato)' },
  { id: '52', displayName: 'प्याज (Onion)' },
  { id: '53', displayName: 'लहसुन (Garlic)' },
  { id: '54', displayName: 'टमाटर (Tomato)' },
  { id: '55', displayName: 'केला (Banana)' },
  { id: '56', displayName: 'सेब (Apple)' },
  { id: '57', displayName: 'चिप्स (Chips)' },
  { id: '58', displayName: 'नमकीन (Namkeen)' },
  { id: '59', displayName: 'मसाला चिप्स (Masala Chips)' },
  { id: '60', displayName: 'तेल (Oil)' },
  { id: '61', displayName: 'घी (Ghee)' },
  { id: '62', displayName: 'मूंगफली (Peanuts)' },
  { id: '63', displayName: 'काजू (Cashews)' },
  { id: '64', displayName: 'बादाम (Almonds)' },
  { id: '65', displayName: 'मखाना (Fox Nuts)' },
  { id: '66', displayName: 'चॉकलेट ड्रिंक (Cocoa Drink)' },
];
