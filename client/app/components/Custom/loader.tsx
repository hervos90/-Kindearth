import React from 'react';
import {  Platform, Text, TouchableOpacity, View, ActivityIndicator} from 'react-native';

import { COLORS, SIZES } from '../../constants/theme';

interface loaderProp {
  loading?: boolean; 
}

export const Loader = ({ loading = false } : loaderProp) => {

      return (
         <>
          {loading &&
             (<View
               style={{
                 backgroundColor: 'rgba(0,0,0,.5)',
                 alignItems: 'center',
                 justifyContent: 'center',
                 position: 'absolute',
                 zIndex: 9,
                 width: '100%',
                 height:'100%',
               }}
             >

                <ActivityIndicator
                  size={'large'}
                  color={COLORS.white}
                />

             </View>)
           }
        </>
      )        
    }

export default Loader;