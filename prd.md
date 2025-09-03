graph TD
    Start[App Launch] --> HomeScreen[Home Screen]
    
    subgraph "Home Screen"
      HomeScreen --> TrendingSection[Browse Trending Movies]
      HomeScreen --> PopularSection[Browse Popular Movies]
      HomeScreen --> UpcomingSection[Browse Upcoming Movies]
      TrendingSection --> HorizontalScroll1[Horizontal Scroll Through Movie Cards]
      PopularSection --> HorizontalScroll2[Horizontal Scroll Through Movie Cards]
      UpcomingSection --> HorizontalScroll3[Horizontal Scroll Through Movie Cards]
      HorizontalScroll1 --> SelectMovie[Select Movie Card]
      HorizontalScroll2 --> SelectMovie
      HorizontalScroll3 --> SelectMovie
    end
    
    subgraph "Navigation"
      BottomNav[Bottom Tab Navigator]
      HomeScreen <--> BottomNav
      BottomNav <--> SearchScreen[Search Screen]
      BottomNav <--> FavoritesScreen[Favorites Screen]
    end
    
    subgraph "Movie Details"
      SelectMovie --> MovieDetailsScreen[Movie Details Screen]
      MovieDetailsScreen --> ViewPoster[View Poster]
      MovieDetailsScreen --> ReadSynopsis[Read Synopsis]
      MovieDetailsScreen --> ViewCast[View Cast Information]
      MovieDetailsScreen --> CheckRating[Check Rating]
      MovieDetailsScreen --> WatchTrailer[Watch YouTube Trailer]
      MovieDetailsScreen --> ToggleFavorite{Add to Favorites?}
      ToggleFavorite -->|Yes| AddToFavorites[Add to Favorites]
      ToggleFavorite -->|No| RemoveFromFavorites[Remove from Favorites]
      AddToFavorites --> SaveToStorage[Save to AsyncStorage]
      RemoveFromFavorites --> UpdateStorage[Update AsyncStorage]
    end
    
    subgraph "Search Functionality"
      SearchScreen --> TypeQuery[Type Search Query]
      TypeQuery --> DynamicResults[View Dynamic Results]
      DynamicResults --> SelectSearchResult[Select Movie from Results]
      SelectSearchResult --> MovieDetailsScreen
    end
    
    subgraph "Favorites Management"
      FavoritesScreen --> ViewFavorites[View Saved Favorites]
      ViewFavorites --> SelectFavorite[Select Favorite Movie]
      SelectFavorite --> MovieDetailsScreen
      FavoritesScreen --> EmptyState{Any Favorites?}
      EmptyState -->|No| ShowEmptyMessage[Show Empty State Message]
      EmptyState -->|Yes| ViewFavorites
    end
    
    SaveToStorage --> FavoritesScreen
    UpdateStorage --> FavoritesScreen