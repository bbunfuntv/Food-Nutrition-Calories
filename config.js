const CONFIG = {
  // 공공데이터포털 API 키 (data.go.kr에서 무료 발급)
  // 발급 후 아래 값을 교체하세요
  PUBLIC_DATA_API_KEY: "39ba17a356e86eaf9c8f7add33ca1a5cc58985e0612654dd91a69c0fc52ad625",

  // USDA FoodData Central API 키 (선택, DEMO_KEY는 하루 1000건 제한)
  // https://fdc.nal.usda.gov/api-guide.html 에서 무료 발급 가능
  USDA_API_KEY: "DEMO_KEY",

  // Spoonacular API 키 (무료 150건/일)
  // https://spoonacular.com/food-api 에서 무료 발급
  SPOONACULAR_API_KEY: "4dafad6ccd7743a399de58e77905de73",

  // API 엔드포인트
  ENDPOINTS: {
    // Open Food Facts (바코드 조회, API 키 불필요)
    OPEN_FOOD_FACTS: "https://world.openfoodfacts.org/api/v2/product",

    // Open Food Facts 음식명 검색
    OPEN_FOOD_FACTS_SEARCH: "https://world.openfoodfacts.org/cgi/search.pl",

    // USDA FoodData Central (영양정보)
    USDA: "https://api.nal.usda.gov/fdc/v1/foods/search",

    // TheMealDB (글로벌 레시피, API 키 불필요)
    MEAL_DB: "https://www.themealdb.com/api/json/v1/1/search.php",

    // TheMealDB 재료별 요리 목록
    MEAL_DB_FILTER: "https://www.themealdb.com/api/json/v1/1/filter.php",

    // TheMealDB 개별 레시피 상세 조회
    MEAL_DB_LOOKUP: "https://www.themealdb.com/api/json/v1/1/lookup.php",

    // 공공데이터포털 식품영양성분 DB (식약처) - CORS 프록시 경유
    // End Point: https://apis.data.go.kr/1471000/FoodNtrCpntDbInfo02 (개발계정 승인 확인됨)
    KOREA_NUTRITION: "https://api.allorigins.win/get?url=" +
      encodeURIComponent("https://apis.data.go.kr/1471000/FoodNtrCpntDbInfo02/getFoodNtrCpntDbInq1"),

    // 공공데이터포털 레시피 DB (농촌진흥청) - CORS 프록시 경유
    KOREA_RECIPE: "https://api.allorigins.win/get?url=" +
      encodeURIComponent("https://openapi.gg.go.kr/ReciipeInfo"),

    // Spoonacular (레시피 폴백, 150건/일 무료)
    SPOONACULAR_SEARCH: "https://api.spoonacular.com/recipes/complexSearch",
    SPOONACULAR_INFO:   "https://api.spoonacular.com/recipes",
  }
};
