namespace LongAudioPlayer.Server.Services
{
    public class BookmarkService
    {
        private readonly Dictionary<string, int> _bookmarks = new Dictionary<string, int>();

        public void SaveBookmark(string audioFileId, int position)
        {
            _bookmarks[audioFileId] = position;
        }

        public int? GetBookmark(string audioFileId)
        {
            return _bookmarks.ContainsKey(audioFileId) ? _bookmarks[audioFileId] : (int?)null;
        }
    }
}
