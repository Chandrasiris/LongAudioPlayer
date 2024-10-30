namespace LongAudioPlayer.Server.Tests
{
    using Xunit;
    using LongAudioPlayer.Server.Services;

    public class AudioServiceTests
    {
        private readonly AudioService _audioService;

        public AudioServiceTests()
        {
            _audioService = new AudioService();
        }

        [Fact]
        public void Play_ShouldSetPlaybackStateToPlaying()
        {
            _audioService.Play();
            Assert.Equal(PlaybackState.Playing, _audioService.State);
        }

        [Fact]
        public void Pause_ShouldSetPlaybackStateToPaused()
        {
            _audioService.Play();
            _audioService.Pause();
            Assert.Equal(PlaybackState.Paused, _audioService.State);
        }
    }

}
