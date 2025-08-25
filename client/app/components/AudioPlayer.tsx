import React, { Component } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Image,
} from 'react-native';
import MultiSlider from '@ptomasroos/react-native-multi-slider';
import { IMAGES, SIZES } from '../constants/theme';
import { GlobalStyleSheet } from '../constants/styleSheet';

const Sound = require('react-native-sound');

interface AudioPlayerProps {
  audio: string;
  theme: {
    colors: {
      title: string;
      border: string;
    };
  };
}

interface AudioPlayerState {
  playState: 'playing' | 'paused';
  playSeconds: number;
  duration: number;
  loading: boolean;
}

export default class AudioPlayer extends Component<AudioPlayerProps, AudioPlayerState> {
  sound: any | null = null;
  timeout: NodeJS.Timeout | null = null;
  sliderEditing: boolean = false;

  constructor(props: AudioPlayerProps) {
    super(props);
    this.state = {
      playState: 'paused',
      playSeconds: 0,
      duration: 0,
      loading: true,
    };
  }

  componentDidMount() {
    this.getAudioDuration();
    this.timeout = setInterval(() => {
      if (
        this.sound &&
        this.sound.isLoaded() &&
        this.state.playState === 'playing' &&
        !this.sliderEditing
      ) {
        this.sound.getCurrentTime((seconds: number) => {
          this.setState({ playSeconds: seconds });
        });
      }
    }, 100);
  }

  componentWillUnmount() {
    this.sound?.release();
    this.sound = null;

    if (this.timeout) {
      clearInterval(this.timeout);
    }
  }

  getAudioDuration = () => {
    const { audio } = this.props;
    this.sound = new Sound(audio, (error: Error | null) => {
      if (error) {
        Alert.alert('Failed to load the sound', error.message);
        throw new Error(error.message);
      } else {
        this.setState({
          duration: this.sound.getDuration(),
          loading: false,
        });
      }
    });
  };

  playComplete = (success: boolean) => {
    if (this.sound) {
      if (success) {
        console.log('Successfully finished playing');
      } else {
        console.log('Playback failed due to audio decoding errors');
      }
      this.setState({ playState: 'paused', playSeconds: 0 });
      this.sound.setCurrentTime(0);
    }
  };

  play = () => {
    const { audio } = this.props;

    if (this.sound) {
      this.sound.play(this.playComplete);
      this.setState({ playState: 'playing' });
    } else {
      this.sound = new Sound(audio, null, (error: Error | null) => {
        if (error) {
          console.log('Failed to load the sound', error);
          Alert.alert('Notice', 'Audio file error. (Error code: 1)');
          this.setState({ playState: 'paused' });
        } else {
          this.setState({
            playState: 'playing',
            duration: this.sound.getDuration(),
          });
          this.sound.play(this.playComplete);
        }
      });
    }
  };

  pause = () => {
    this.sound?.pause();
    this.setState({ playState: 'paused' });
  };

  jumpSeconds = (secsDelta: number) => {
    if (this.sound) {
      this.sound.getCurrentTime((secs: number) => {
        let nextSecs = secs + secsDelta;
        if (nextSecs < 0) nextSecs = 0;
        else if (nextSecs > this.state.duration) nextSecs = this.state.duration;
        this.sound.setCurrentTime(nextSecs);
        this.setState({ playSeconds: nextSecs });
      });
    }
  };

  onSliderEditing = (value: number[]) => {
    if (this.sound) {
      const newValue = value[0];
      this.sound.setCurrentTime(newValue);
      this.setState({ playSeconds: newValue });
    }
  };

  getAudioTimeString(seconds: number): string {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    return `${h < 10 ? '0' : ''}${h}:${m < 10 ? '0' : ''}${m}:${s < 10 ? '0' : ''}${s}`;
  }

  render() {
    const { playState, playSeconds, duration, loading } = this.state;
    const { theme } = this.props;

    const currentTimeString = this.getAudioTimeString(playSeconds);
    const durationString = this.getAudioTimeString(duration);

    return (
      <View
        style={{
          justifyContent: 'center',
          flexDirection: 'row',
          height: 56,
          alignItems: 'center',
          paddingHorizontal: 10,
          paddingTop: 10,
        }}
      >
        {loading ? (
          <View
            accessible
            accessibilityLabel="Loading"
            accessibilityHint="Loading audio"
            style={{
              height: 50,
              width: 50,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ActivityIndicator color="#000" />
          </View>
        ) : (
          <>
            {playState === 'playing' ? (
              <TouchableOpacity
                onPress={this.pause}
                accessible
                accessibilityLabel="Pause"
                accessibilityHint="Pause audio"
                style={{
                  height: 50,
                  width: 50,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Image
                  style={[GlobalStyleSheet.image2, { tintColor: theme.colors.title }]}
                  source={IMAGES.pause}
                />
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                onPress={this.play}
                accessible
                accessibilityLabel="Play"
                accessibilityHint="Play audio"
                style={{
                  height: 50,
                  width: 50,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Image
                  style={[GlobalStyleSheet.image2, { tintColor: theme.colors.title }]}
                  source={IMAGES.play}
                />
              </TouchableOpacity>
            )}
          </>
        )}
        <Text style={{ color: theme.colors.title, alignSelf: 'center' }}>{currentTimeString}</Text>
        <View
          style={{ flex: 1, paddingHorizontal: 22 }}
          accessible
          accessibilityLabel="Control bar"
          accessibilityHint="Control audio"
        >
          <MultiSlider
            trackStyle={{
              height: 4,
              borderRadius: 2,
              backgroundColor: theme.colors.border,
            }}
            selectedStyle={{
              backgroundColor: theme.colors.title,
            }}
            values={[playSeconds]}
            min={0}
            max={duration > 0 ? duration : 100}
            onValuesChange={this.onSliderEditing}
            markerStyle={{
              backgroundColor: theme.colors.title,
              top: 1.5,
              height: 15,
              width: 15,
            }}
            sliderLength={SIZES.width - 260}
          />
        </View>
        <Text
          style={{
            color: theme.colors.title,
            alignSelf: 'center',
            paddingRight: 10,
          }}
        >
          {durationString}
        </Text>
      </View>
    );
  }
}
