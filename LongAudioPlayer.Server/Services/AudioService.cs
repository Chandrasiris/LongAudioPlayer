namespace LongAudioPlayer.Server.Services
{
        public enum PlaybackState
        {
            Stopped,
            Playing,
            Paused
        }

        public class AudioService
        {
            public PlaybackState State { get; private set; } = PlaybackState.Stopped;

            public void Play()
            {
                State = PlaybackState.Playing;
            }

            public void Pause()
            {
                State = PlaybackState.Paused;
            }

            public void Stop()
            {
                State = PlaybackState.Stopped;
            }
        }
    

}
