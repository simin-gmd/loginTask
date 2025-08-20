import { createVuetify } from 'vuetify';
import '@mdi/font/css/materialdesignicons.css';
import * as components from 'vuetify/components';
import * as directives from 'vuetify/directives';
import { lightThemes } from '@/theme/LightTheme';

export default createVuetify({
  components,
  directives,
  locale: {
    rtl: { en: true },
    locale: 'en',
  },
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        ...lightThemes,
      },
      dark: {
        variables: {
          'theme-background': 'red',
        },
        colors: {
          blue1: '#4B0CFD',
          white1: '#F3F4FA',
          primary: '#000',
          primary50: '#DBCEFF',
          primary100: '#B79EFE',
          primary200: '#936DFE',
          primary300: '#6F3DFD',
          secondary50: '#FFF4CC',
          secondary100: '#FFE999',
          secondary200: '#FFDD66',
          secondary400: '#FFC700',
          secondary300: '#FFD233',
          secondaryDanger100: '#E16B6B',
          secondaryDanger50: '#FBEAEA',
          secondaryDanger200: '#A92323',
          surface400: '#4D547C',
          surface500: '#232B53',
          surface600: '#202645',
          surface700: '#181D33',
          surface800: '#101322',
          surface900: '#080A12',
        },
      },
    },
  },
  defaults: {
    VBtn: {},
    VCard: {
      rounded: 'md',
    },
    VTextField: {
      rounded: 'md',
    },
    VFileInput: {
      rounded: 'md',
    },
    VTextarea: { rounded: 'md' },
    VTooltip: {
      // set v-tooltip default location to top
      location: 'top',
    },
  },
});
