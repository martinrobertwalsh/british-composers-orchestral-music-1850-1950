import {createContext} from 'react';
import type {YouTubeWorkPlayerController} from './youtubePlayer';
export const CardPopupContext=createContext<{players:Record<string,YouTubeWorkPlayerController>}|null>(null);
