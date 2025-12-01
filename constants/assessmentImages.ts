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

// FOR WEB: Return the imageUrl string directly (works with Expo web)
// FOR NATIVE: Use require() through ASSESSMENT_IMAGES if needed
// For Expo web - return URI format that works with require()
export function getImageSource(imageUrl: string | undefined) {
  if (!imageUrl) return null;
  
  // Extract filename from URL path
  const filename = imageUrl.split('/').pop() || '';
  
  // Map filenames to required modules
  const imageMap: { [key: string]: any } = {
    'red_color_assessment.png': require('@/public/images/red_color_assessment.png'),
    'blue_color_assessment.png': require('@/public/images/blue_color_assessment.png'),
    'yellow_color_assessment.png': require('@/public/images/yellow_color_assessment.png'),
    'green_color_assessment.png': require('@/public/images/green_color_assessment.png'),
    'red_apple_single.png': require('@/public/images/red_apple_single.png'),
    'yellow_banana_single.png': require('@/public/images/yellow_banana_single.png'),
    'blue_bird_single.png': require('@/public/images/blue_bird_single.png'),
    'green_leaf_single.png': require('@/public/images/green_leaf_single.png'),
    'individual_wooden_chair.png': require('@/public/images/individual_wooden_chair.png'),
    'individual_wooden_table.png': require('@/public/images/individual_wooden_table.png'),
    'individual_bed.png': require('@/public/images/individual_bed.png'),
    'individual_door.png': require('@/public/images/individual_door.png'),
    'individual_hand.png': require('@/public/images/individual_hand.png'),
    'individual_foot.png': require('@/public/images/individual_foot.png'),
    'individual_head.png': require('@/public/images/individual_head.png'),
    'individual_ear.png': require('@/public/images/individual_ear.png'),
    'child_eating_action.png': require('@/public/images/child_eating_action.png'),
    'child_drinking_action.png': require('@/public/images/child_drinking_action.png'),
    'child_eating_food,_assessment_picture.png': require('@/public/images/child_eating_food,_assessment_picture.png'),
    'boy_drinking_water,_assessment_picture.png': require('@/public/images/boy_drinking_water,_assessment_picture.png'),
    'child_sleeping_in_bed,_assessment_picture.png': require('@/public/images/child_sleeping_in_bed,_assessment_picture.png'),
    'child_running_fast,_assessment_picture.png': require('@/public/images/child_running_fast,_assessment_picture.png'),
    'ball_rolling_motion,_assessment_picture.png': require('@/public/images/ball_rolling_motion,_assessment_picture.png'),
    'cat_chasing_mouse_action_scene.png': require('@/public/images/cat_chasing_mouse_action_scene.png'),
    'brown_dog_sitting,_clinical_picture.png': require('@/public/images/brown_dog_sitting,_clinical_picture.png'),
    'colorful_fish_swimming,_assessment_picture.png': require('@/public/images/colorful_fish_swimming,_assessment_picture.png'),
    'blue_bird_flying,_clinical_picture.png': require('@/public/images/blue_bird_flying,_clinical_picture.png'),
    'dog_for_speech_assessment_card.png': require('@/public/images/dog_for_speech_assessment_card.png'),
    'cat_for_speech_assessment_card.png': require('@/public/images/cat_for_speech_assessment_card.png'),
    'bird_for_speech_assessment_card.png': require('@/public/images/bird_for_speech_assessment_card.png'),
    'fish_for_speech_assessment_card.png': require('@/public/images/fish_for_speech_assessment_card.png'),
    'action_verbs_for_assessment.png': require('@/public/images/action_verbs_for_assessment.png'),
    'clothing_for_assessment.png': require('@/public/images/clothing_for_assessment.png'),
    'animals_set_2_for_assessment.png': require('@/public/images/animals_set_2_for_assessment.png'),
    'fruits_for_assessment.png': require('@/public/images/fruits_for_assessment.png'),
  };
  
  return imageMap[filename] || null;
};
}
