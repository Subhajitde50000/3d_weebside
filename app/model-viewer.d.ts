declare namespace JSX {
  interface IntrinsicElements {
    'model-viewer': ModelViewerJSX & React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
  }
}

interface ModelViewerJSX {
  src: string;
  poster?: string;
  alt?: string;
  ar?: boolean;
  'ar-modes'?: string;
  'ar-scale'?: string;
  'auto-rotate'?: boolean;
  'auto-rotate-delay'?: string | number;
  'camera-controls'?: boolean;
  'camera-orbit'?: string;
  'camera-target'?: string;
  'environment-image'?: string;
  exposure?: string;
  'field-of-view'?: string;
  'interaction-policy'?: string;
  'interaction-prompt'?: string;
  'interaction-prompt-style'?: string;
  'interaction-prompt-threshold'?: string;
  'loading'?: string;
  'max-camera-orbit'?: string;
  'min-camera-orbit'?: string;
  'min-field-of-view'?: string;
  'max-field-of-view'?: string;
  'reveal'?: string;
  'shadow-intensity'?: string;
  'shadow-softness'?: string;
  'skybox-image'?: string;
  'touch-action'?: string;
  autoplay?: boolean;
  id?: string;
  ref?: React.Ref<any>;
}
