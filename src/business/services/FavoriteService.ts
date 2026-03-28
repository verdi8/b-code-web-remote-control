
let instance: FavoriteService | null = null;

/**
 * Hook to use the FavoriteService singleton instance
 * @returns The FavoriteService instance
 */
export function useFavoriteService() : FavoriteService {
  if (instance === null) {
    instance = new FavoriteService();
  }
  return instance;
}


/**
 * Service to manage favorites
 */
export class FavoriteService {

  /**
   * Set to store favorite codes
   */
  private favorites: Set<string> = new Set();


  /**
   * Checks if a code is marked as favorite.
   * @param code The code to check.
   * @returns True if the code is a favorite, false otherwise.
   */
  isFavorite(code: string): boolean {
    return this.favorites.has(code);
  }

  /**
   * Saves the list of favorite codes.
   * @param codes Array of favorite codes to save.
   */
  addFavorite(code: string): void {
    console.log(`Adding favorite: ${code}`);
    this.favorites.add(code);
  }

  /**
   * Removes a code from the list of favorites.
   * @param code The code to remove.
   */
  removeFavorite(code: string): void {
    console.log(`Removing favorite: ${code}`);
    this.favorites.delete(code);
  }
}
