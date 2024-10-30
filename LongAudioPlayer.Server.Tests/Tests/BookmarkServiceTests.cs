using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Xunit;
using LongAudioPlayer.Server.Services;

namespace LongAudioPlayer.Server.Tests.Tests
{
    
    public class BookmarkServiceTests
    {
        private readonly BookmarkService _bookmarkService;

        public BookmarkServiceTests()
        {
            _bookmarkService = new BookmarkService();
        }

        [Fact]
        public void SaveBookmark_ShouldSavePlaybackPosition()
        {
            var audioFileId = "audio1";
            var position = 120;

            _bookmarkService.SaveBookmark(audioFileId, position);

            Assert.Equal(position, _bookmarkService.GetBookmark(audioFileId));
        }

        [Fact]
        public void GetBookmark_ShouldReturnLastSavedPosition()
        {
            var audioFileId = "audio1";
            var position = 250;

            _bookmarkService.SaveBookmark(audioFileId, position);
            var retrievedPosition = _bookmarkService.GetBookmark(audioFileId);

            Assert.Equal(position, retrievedPosition);
        }
    }

}
