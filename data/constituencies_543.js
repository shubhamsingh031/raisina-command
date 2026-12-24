/* ==========================================================================
   RAISINA COMMAND — EXACT 543 LOK SABHA CONSTITUENCY DATABASE (28 STATES + 8 UTs)
   ========================================================================== */
(() => {
  'use strict';

  const STATE_SPECS = [
    ['UP','Uttar Pradesh','north',80,54,['Varanasi','Lucknow','Kanpur','Agra','Prayagraj','Gorakhpur','Ghaziabad','Gautam Buddha Nagar','Meerut','Ayodhya (Faizabad)','Mathura','Bareilly','Aligarh','Moradabad','Jhansi','Rae Bareli','Amethi','Kannauj','Azamgarh','Mainpuri']],
    ['MH','Maharashtra','west',48,51,['Mumbai South','Mumbai North','Mumbai North West','Pune','Nagpur','Thane','Nashik','Aurangabad','Kolhapur','Baramati','Solapur','Satara','Ratnagiri-Sindhudurg','Amravati','Jalgaon','Nanded']],
    ['WB','West Bengal','east',42,46,['Kolkata Dakshin','Kolkata Uttar','Howrah','Darjeeling','Siliguri (Jalpaiguri)','Asansol','Durgapur (Bardhaman)','Malda Uttar','Murshidabad','Diamond Harbour','Jadavpur','Dum Dum','Kharagpur (Medinipur)','Cooch Behar']],
    ['BR','Bihar','east',40,52,['Patna Sahib','Pataliputra','Gaya','Muzaffarpur','Bhagalpur','Darbhanga','Purnia','Begusarai','Hajipur','Saran','Nalanda','Munger','Sasaram','Buxar']],
    ['TN','Tamil Nadu','south',39,38,['Chennai Central','Chennai South','Chennai North','Coimbatore','Madurai','Tiruchirappalli','Salem','Vellore','Kanyakumari','Thoothukudi','Erode','Thanjavur','Tirunelveli','Nilgiris']],
    ['MP','Madhya Pradesh','north',29,57,['Bhopal','Indore','Gwalior','Jabalpur','Ujjain','Vidisha','Chhindwara','Rewa','Sagar','Satna','Khajuraho','Guna']],
    ['KA','Karnataka','south',28,51,['Bengaluru South','Bengaluru Central','Bengaluru North','Mysuru','Mangaluru (Dakshina Kannada)','Hubballi-Dharwad','Belagavi','Shivamogga','Mandya','Kalaburagi','Ballari','Tumakuru']],
    ['GJ','Gujarat','west',26,59,['Gandhinagar','Ahmedabad East','Ahmedabad West','Surat','Vadodara','Rajkot','Jamnagar','Bhavnagar','Kachchh','Navsari','Anand','Bharuch']],
    ['AP','Andhra Pradesh','south',25,49,['Visakhapatnam','Vijayawada','Guntur','Tirupati','Rajahmundry','Kakinada','Nellore','Kurnool','Kadapa','Anantapur']],
    ['RJ','Rajasthan','north',25,54,['Jaipur','Jodhpur','Udaipur','Kota','Ajmer','Bikaner','Alwar','Sikar','Barmer','Chittorgarh']],
    ['OD','Odisha','east',21,52,['Bhubaneswar','Cuttack','Puri','Sambalpur','Rourkela (Sundargarh)','Balasore','Berhampur','Kendrapara','Koraput']],
    ['KL','Kerala','south',20,37,['Thiruvananthapuram','Ernakulam','Kozhikode','Thrissur','Wayanad','Kannur','Kollam','Alappuzha','Kottayam']],
    ['TG','Telangana','south',17,47,['Hyderabad','Secunderabad','Malkajgiri','Chevella','Warangal','Karimnagar','Nizamabad','Khammam']],
    ['AS','Assam','ne',14,54,['Guwahati','Dibrugarh','Jorhat','Silchar','Kaziranga','Sonitpur','Dhubri']],
    ['JH','Jharkhand','east',14,51,['Ranchi','Jamshedpur','Dhanbad','Hazaribagh','Dumka','Godda','Khunti']],
    ['PB','Punjab','north',13,44,['Amritsar','Ludhiana','Jalandhar','Patiala','Bathinda','Gurdaspur','Chandigarh Rim (Anandpur Sahib)']],
    ['CG','Chhattisgarh','east',11,54,['Raipur','Bilaspur','Durg','Bastar','Korba','Rajnandgaon']],
    ['HR','Haryana','north',10,51,['Gurugram','Faridabad','Karnal','Rohtak','Hisar','Ambala','Kurukshetra']],
    ['DL','Delhi','north',7,53,['New Delhi','Chandni Chowk','South Delhi','East Delhi','West Delhi','North East Delhi','North West Delhi']],
    ['JK','Jammu & Kashmir','north',5,46,['Srinagar','Jammu','Udhampur','Anantnag-Rajouri','Baramulla']],
    ['UK','Uttarakhand','north',5,57,['Dehradun (Tehri Garhwal)','Haridwar','Nainital-Udhamsingh Nagar','Garhwal','Almora']],
    ['HP','Himachal Pradesh','north',4,55,['Shimla','Mandi','Kangra','Hamirpur']],
    ['AR','Arunachal Pradesh','ne',2,56,['Arunachal West','Arunachal East']],
    ['DN','Dadra & Nagar Haveli and Daman & Diu','west',2,54,['Dadra & Nagar Haveli','Daman & Diu']],
    ['GA','Goa','west',2,51,['North Goa','South Goa']],
    ['MN','Manipur','ne',2,46,['Inner Manipur','Outer Manipur']],
    ['ML','Meghalaya','ne',2,48,['Shillong','Tura']],
    ['TR','Tripura','ne',2,54,['Tripura West','Tripura East']],
    ['AN','Andaman & Nicobar Islands','south',1,52,['Andaman & Nicobar Islands']],
    ['CH','Chandigarh','north',1,51,['Chandigarh']],
    ['LA','Ladakh','north',1,50,['Ladakh']],
    ['LD','Lakshadweep','south',1,44,['Lakshadweep']],
    ['MZ','Mizoram','ne',1,48,['Mizoram']],
    ['NL','Nagaland','ne',1,49,['Nagaland']],
    ['PY','Puducherry','south',1,46,['Puducherry']],
    ['SK','Sikkim','ne',1,53,['Sikkim']]
  ];

  const list = [];
  let seq = 1;
  for (const [code, state, region, count, baseGov, named] of STATE_SPECS) {
    for (let i = 0; i < count; i++) {
      const seatName = i < named.length ? named[i] : `${state} Division-${i + 1}`;
      const det = ((seq * 37 + i * 13) % 19) - 9; // Deterministic seat variance (-9..+9)
      const govShare = Math.max(24, Math.min(76, baseGov + det));
      const category = (seq % 7 === 0) ? 'SC' : (seq % 13 === 0) ? 'ST' : 'GEN';
      const urban = i < Math.max(1, Math.round(count * 0.3)) ? 1 : 0;
      list.push({
        id: `${code}_${String(i + 1).padStart(2, '0')}`,
        no: seq,
        name: seatName,
        state,
        code,
        stateCode: code,
        region,
        category,
        urban,
        baseGov: govShare,
        govShare,
        lean: Number((govShare - 50).toFixed(1)),
        margin: Number(Math.abs(govShare - 50).toFixed(1)),
        swing: Math.abs(govShare - 50) <= 5.5
      });
      seq++;
    }
  }

  window.RAISINA_CONSTITUENCIES_543 = list;
})();