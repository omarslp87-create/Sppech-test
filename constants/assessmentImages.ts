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
  
  // Food & Fruits - INDIVIDUAL DISTINCT
  red_apple: require('@/public/images/red_apple_single.png'),
  yellow_banana: require('@/public/images/yellow_banana_single.png'),
  green_leaf: require('@/public/images/green_leaf_single.png'),
  orange_fruit: require('@/public/images/orange_fruit_single.png'),
  purple_grape: require('@/public/images/purple_grape_single.png'),
  
  // Colors - INDIVIDUAL DISTINCT
  red_color: require('@/public/images/red_color_assessment.png'),
  blue_color: require('@/public/images/blue_color_assessment.png'),
  yellow_color: require('@/public/images/yellow_color_assessment.png'),
  green_color: require('@/public/images/green_color_assessment.png'),
  
  // Household Objects
  chair: require('@/public/images/individual_wooden_chair.png'),
  table: require('@/public/images/individual_wooden_table.png'),
  bed: require('@/public/images/individual_bed.png'),
  door: require('@/public/images/individual_door.png'),
  
  // Body Parts - INDIVIDUAL
  hand: require('@/public/images/individual_hand.png'),
  foot: require('@/public/images/individual_foot.png'),
  head: require('@/public/images/individual_head.png'),
  ear: require('@/public/images/individual_ear.png'),
  
  // Actions & Verbs - INDIVIDUAL DISTINCT (NOT COMPOSITE)
  running_action: require('@/public/images/running_action.png'),
  walking_action: require('@/public/images/walking_action.png'),
  jumping_action: require('@/public/images/jumping_action.png'),
  sitting_action: require('@/public/images/sitting_action.png'),
  standing_action: require('@/public/images/standing_action.png'),
  lying_action: require('@/public/images/lying_action.png'),
  crawling_action: require('@/public/images/crawling_action.png'),
  dancing_action: require('@/public/images/dancing_action.png'),
  
  // Individual action images
  eating: require('@/public/images/child_eating_action.png'),
  drinking: require('@/public/images/child_drinking_action.png'),
  sleeping: require('@/public/images/child_sleeping_in_bed,_assessment_picture.png'),
  playing: require('@/public/images/child_running_fast,_assessment_picture.png'),
};

// OWLS-II FORMAT: Each option has ONE distinct individual image (not composite)
export function getImageSource(imageUrl: string | undefined) {
  if (!imageUrl) return null;
  
  // Extract filename from URL path
  const filename = imageUrl.split('/').pop() || '';
  
  // Map ALL filenames to require() for proper Expo web loading
  const imageMap: { [key: string]: any } = {
    // Individual animals
    'dog_for_speech_assessment_card.png': require('@/public/images/dog_for_speech_assessment_card.png'),
    'cat_for_speech_assessment_card.png': require('@/public/images/cat_for_speech_assessment_card.png'),
    'bird_for_speech_assessment_card.png': require('@/public/images/bird_for_speech_assessment_card.png'),
    'fish_for_speech_assessment_card.png': require('@/public/images/fish_for_speech_assessment_card.png'),
    
    // Individual fruits - DISTINCT
    'red_apple_single.png': require('@/public/images/red_apple_single.png'),
    'yellow_banana_single.png': require('@/public/images/yellow_banana_single.png'),
    'orange_fruit_single.png': require('@/public/images/orange_fruit_single.png'),
    'purple_grape_single.png': require('@/public/images/purple_grape_single.png'),
    
    // Individual colors - DISTINCT
    'red_color_assessment.png': require('@/public/images/red_color_assessment.png'),
    'blue_color_assessment.png': require('@/public/images/blue_color_assessment.png'),
    'yellow_color_assessment.png': require('@/public/images/yellow_color_assessment.png'),
    'green_color_assessment.png': require('@/public/images/green_color_assessment.png'),
    
    // Individual household objects - DISTINCT
    'individual_wooden_chair.png': require('@/public/images/individual_wooden_chair.png'),
    'individual_wooden_table.png': require('@/public/images/individual_wooden_table.png'),
    'individual_bed.png': require('@/public/images/individual_bed.png'),
    'individual_door.png': require('@/public/images/individual_door.png'),
    
    // Individual body parts - DISTINCT
    'individual_hand.png': require('@/public/images/individual_hand.png'),
    'individual_foot.png': require('@/public/images/individual_foot.png'),
    'individual_head.png': require('@/public/images/individual_head.png'),
    'individual_ear.png': require('@/public/images/individual_ear.png'),
    
    // Individual action images - DISTINCT (NEW)
    'running_action.png': require('@/public/images/running_action.png'),
    'walking_action.png': require('@/public/images/walking_action.png'),
    'jumping_action.png': require('@/public/images/jumping_action.png'),
    'sitting_action.png': require('@/public/images/sitting_action.png'),
    'standing_action.png': require('@/public/images/standing_action.png'),
    'lying_action.png': require('@/public/images/lying_action.png'),
    'crawling_action.png': require('@/public/images/crawling_action.png'),
    'dancing_action.png': require('@/public/images/dancing_action.png'),
    
    // Individual scene pictures
    'child_eating_action.png': require('@/public/images/child_eating_action.png'),
    'child_drinking_action.png': require('@/public/images/child_drinking_action.png'),
    'child_eating_food,_assessment_picture.png': require('@/public/images/child_eating_food,_assessment_picture.png'),
    'boy_drinking_water,_assessment_picture.png': require('@/public/images/boy_drinking_water,_assessment_picture.png'),
    'child_sleeping_in_bed,_assessment_picture.png': require('@/public/images/child_sleeping_in_bed,_assessment_picture.png'),
    'child_running_fast,_assessment_picture.png': require('@/public/images/child_running_fast,_assessment_picture.png'),
    'ball_rolling_motion,_assessment_picture.png': require('@/public/images/ball_rolling_motion,_assessment_picture.png'),
    'blue_bird_single.png': require('@/public/images/blue_bird_single.png'),
    'green_leaf_single.png': require('@/public/images/green_leaf_single.png'),
  };
  
  return imageMap[filename] || null;
}
