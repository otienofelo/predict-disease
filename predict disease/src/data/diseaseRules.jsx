// list of anailabe animals and prediction function

export const animals = ['cow', 'goat', 'sheep', 'chicken'];

export const predictDisease = (symptoms) => {
  // checking pneumonia
  if (symptoms.fever &&symptoms.coughing &&symptoms.lossOfAppetite) {
    return {
      disease: 'Pneumonia',
      advice:
        'Isolate the animal,Provide warm shelter,Ensure proper ventilation and Consult a veterinarian for antibiotics.',
        severity: 'High',
    };
}
}

//Mastatis

if (symptoms.fever && symptoms.lossOfAppetite && symptoms.reducedMilkProduction) {
    return {
      disease: 'Mastitis',
      advice: 'Milk affected quarters regularly,Apply warm compresses,Maintain clean bedding and Consult vet for anti-inflammatory medication',
  severity: 'Medium',
    }

}
//Foot and mouth disease
if (symptoms.fever && symptoms.diarrhea && symptoms.weakness) {
    return {
      disease: 'Foot and Mouth Disease',
      advice: 'Immediately isolate the animal,Disinfect premises ,Report to veterinary authorities and Provide soft feed',
      severity: 'High',
    }
}
//Parasitic infection
  if (symptoms.diarrhea && symptoms.weakness && !symptoms.fever) {
    return {
      disease: 'Parasitic Infection',
      advice: 'Deworm the animal,Provide clean water, Practice rotational grazing and Maintain clean housing',
      severity: 'Low',
    }
}
