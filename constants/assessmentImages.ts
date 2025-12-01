// Clinical Assessment Images - Imported for proper Expo loading
// All images use require() for reliable cross-platform loading
// OWLS-II FORMAT: Each option has DISTINCT individual picture

export const ASSESSMENT_IMAGES = {
  // Animals
  dog: require('@/public/images/dog_for_speech_assessment_card.png'),
  cat: require('@/public/images/cat_for_speech_assessment_card.png'),
  bird: require('@/public/images/bird_for_speech_assessment_card.png'),
  fish: require('@/public/images/fish_for_speech_assessment_card.png'),
  blue_bird: require('@/public/images/blue_bird_single.png'),
  animals_set_2: require('@/public/images/animals_set_2_for_assessment.png'),
  
  // Food & Fruits - INDIVIDUAL
  red_apple: require('@/public/images/red_apple_single.png'),
  yellow_banana: require('@/public/images/yellow_banana_single.png'),
  green_leaf: require('@/public/images/green_leaf_single.png'),
  fruits: require('@/public/images/fruits_for_assessment.png'),
  
  // Colors - INDIVIDUAL DISTINCT
  red_color: require('@/public/images/red_color_assessment.png'),
  blue_color: require('@/public/images/blue_color_assessment.png'),
  yellow_color: require('@/public/images/yellow_color_assessment.png'),
  green_color: require('@/public/images/green_color_assessment.png'),
  colors: require('@/public/images/colors_for_assessment.png'),
  
  // Household Objects
  household_objects: require('@/public/images/household_objects_for_assessment.png'),
  
  // Body Parts
  body_parts: require('@/public/images/body_parts_for_assessment.png'),
  
  // Actions & Verbs
  action_verbs: require('@/public/images/action_verbs_for_assessment.png'),
  
  // Size Concepts
  size_concepts: require('@/public/images/size_concepts_for_assessment.png'),
  
  // Clothing
  clothing: require('@/public/images/clothing_for_assessment.png'),
  
  // Articulation
  articulation_s: require('@/public/images/articulation_phoneme_s.png'),
  articulation_sh: require('@/public/images/articulation_phoneme_sh.png'),
  
  // Fluency
  fluency: require('@/public/images/fluency_assessment_indicators.png'),
  
  // Voice
  voice: require('@/public/images/voice_quality_assessment.png'),
};

// Map image URLs to actual imported images
// OWLS-II FORMAT: Each image is distinct and individual
export function getImageSource(imageUrl: string | undefined) {
  if (!imageUrl) return null;
  
  const urlMap: { [key: string]: keyof typeof ASSESSMENT_IMAGES } = {
    'dog_for_speech_assessment_card.png': 'dog',
    'cat_for_speech_assessment_card.png': 'cat',
    'bird_for_speech_assessment_card.png': 'bird',
    'fish_for_speech_assessment_card.png': 'fish',
    'blue_bird_single.png': 'blue_bird',
    'animals_set_2_for_assessment.png': 'animals_set_2',
    'red_apple_single.png': 'red_apple',
    'yellow_banana_single.png': 'yellow_banana',
    'green_leaf_single.png': 'green_leaf',
    'fruits_for_assessment.png': 'fruits',
    'red_color_assessment.png': 'red_color',
    'blue_color_assessment.png': 'blue_color',
    'yellow_color_assessment.png': 'yellow_color',
    'green_color_assessment.png': 'green_color',
    'colors_for_assessment.png': 'colors',
    'household_objects_for_assessment.png': 'household_objects',
    'body_parts_for_assessment.png': 'body_parts',
    'action_verbs_for_assessment.png': 'action_verbs',
    'size_concepts_for_assessment.png': 'size_concepts',
    'clothing_for_assessment.png': 'clothing',
    'articulation_phoneme_s.png': 'articulation_s',
    'articulation_phoneme_sh.png': 'articulation_sh',
    'fluency_assessment_indicators.png': 'fluency',
    'voice_quality_assessment.png': 'voice',
  };

  const filename = imageUrl.split('/').pop() || '';
  const key = urlMap[filename];
  return key && ASSESSMENT_IMAGES[key] ? ASSESSMENT_IMAGES[key] : null;
}
