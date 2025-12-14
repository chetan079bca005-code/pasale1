import { extendTheme, ThemeConfig } from '@chakra-ui/react';
import { mode, StyleFunctionProps } from '@chakra-ui/theme-tools';

const config: ThemeConfig = {
  initialColorMode: 'system',
  useSystemColorMode: true,
};

const colors = {
  brand: {
    50: '#ecf2ff',
    100: '#c5d6fc',
    200: '#9ebaf9',
    300: '#769ef7',
    400: '#4f82f4',
    500: '#2866F2',
    600: '#2052c2',
    700: '#183d91',
    800: '#102961',
    900: '#081430',
  },
};

const styles = {
  global: (props: StyleFunctionProps) => ({
    html: {
      h: '100%',
    },
    body: {
      bg: mode('gray.50', 'gray.900')(props),
      color: mode('gray.800', 'whiteAlpha.900')(props),
      minH: '100%',
      transitionProperty: 'background-color, color',
      transitionDuration: '0.2s',
      lineHeight: 'base',
    },
    '#root': {
      h: '100%',
      minH: '100vh',
      bg: mode('gray.50', 'gray.900')(props),
    }
  }),
};

const components = {
  Button: {
    baseStyle: {
      fontWeight: 'semibold',
      borderRadius: 'lg',
    },
    variants: {
      solid: (props: StyleFunctionProps) => ({
        bg: props.colorScheme === 'brand' ? 'brand.500' : mode('gray.100', 'whiteAlpha.200')(props),
        color: props.colorScheme === 'brand' ? 'white' : mode('gray.800', 'white')(props),
        _hover: {
          bg: props.colorScheme === 'brand' ? 'brand.600' : mode('gray.200', 'whiteAlpha.300')(props),
          transform: 'translateY(-1px)',
          boxShadow: 'md',
        },
      }),
      ghost: (props: StyleFunctionProps) => ({
        _hover: {
          bg: mode('brand.50', 'whiteAlpha.200')(props),
          color: 'brand.500',
        },
      }),
      outline: (props: StyleFunctionProps) => ({
        borderColor: mode('gray.200', 'gray.700')(props),
        color: mode('gray.800', 'whiteAlpha.900')(props),
        _hover: {
          bg: mode('gray.50', 'whiteAlpha.100')(props),
        }
      })
    },
  },
  Card: {
    baseStyle: (props: StyleFunctionProps) => ({
      container: {
        bg: mode('white', 'gray.800')(props),
        borderRadius: 'xl',
        boxShadow: mode('sm', 'lg')(props),
        borderWidth: '1px',
        borderColor: mode('gray.200', 'gray.700')(props),
      },
    }),
  },
  Modal: {
    baseStyle: (props: StyleFunctionProps) => ({
      dialog: {
        bg: mode('white', 'gray.800')(props),
      }
    })
  },
  Menu: {
    baseStyle: (props: StyleFunctionProps) => ({
      list: {
        bg: mode('white', 'gray.800')(props),
        borderColor: mode('gray.200', 'gray.700')(props),
        borderWidth: '1px',
      },
      item: {
        bg: 'transparent',
        _hover: {
          bg: mode('gray.100', 'whiteAlpha.200')(props),
        },
        _focus: {
          bg: mode('gray.100', 'whiteAlpha.200')(props),
        }
      }
    })
  },
  Input: {
    variants: {
      outline: (props: StyleFunctionProps) => ({
        field: {
          bg: mode('white', 'gray.800')(props),
          borderColor: mode('gray.200', 'gray.700')(props),
          _placeholder: {
            color: mode('gray.400', 'gray.500')(props)
          },
          color: mode('gray.800', 'white')(props),
        },
      }),
    },
    defaultProps: {
      variant: 'outline'
    }
  },
  Select: {
    variants: {
      outline: (props: StyleFunctionProps) => ({
        field: {
          bg: mode('white', 'gray.800')(props),
          borderColor: mode('gray.200', 'gray.700')(props),
          color: mode('gray.800', 'white')(props),
        }
      })
    }
  },
  Table: {
    variants: {
      simple: (props: StyleFunctionProps) => ({
        th: {
          borderColor: mode('gray.200', 'gray.700')(props),
          color: mode('gray.600', 'gray.400')(props),
        },
        td: {
          borderColor: mode('gray.200', 'gray.700')(props),
          color: mode('gray.800', 'whiteAlpha.900')(props),
        }
      })
    }
  }
};

const theme = extendTheme({
  config,
  colors,
  styles,
  components,
  fonts: {
    heading: `'Outfit', sans-serif`,
    body: `'Inter', sans-serif`,
  },
});

export default theme;
