export $(cat .env.local | xargs)

mkdir -p "./.storyblok"

echo "Pulling Storyblok components for space ID: $STORYBLOK_SPACE_ID"
npx storyblok components pull --space $STORYBLOK_SPACE_ID --filename components 

if [ ! -f "./.storyblok/components/$STORYBLOK_SPACE_ID/components.json" ]; then
  echo "Failed to pull Storyblok components. ./.storyblok/components/$STORYBLOK_SPACE_ID/components.json not found."
  exit 1
fi

echo "Generating TypeScript types from ./.storyblok/components/$STORYBLOK_SPACE_ID/components.json"

SOURCE_FILE_PATHS="./.storyblok/components/$STORYBLOK_SPACE_ID/components.json"
DESTINATION_FILE_PATH="./.storyblok/"

storyblok types generate \
  --space $STORYBLOK_SPACE_ID \
