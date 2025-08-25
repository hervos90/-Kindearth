import { View } from 'react-native'
import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { useTheme } from '@react-navigation/native';
import RBSheet from 'react-native-raw-bottom-sheet';
import SongoptionSheet from '../../components/bottomsheet/SongoptionSheet';
import ChatoptionSheet from '../../components/bottomsheet/ChatoptionSheet';
import Chatroomsinfo from '../../components/bottomsheet/Chatroomsinfo';
import PostShareSheet from '../../components/bottomsheet/PostShareSheet';
import PostoptionSheet from '../../components/bottomsheet/PostoptionSheet';
import MusicoptionSheet from '../../components/bottomsheet/MusicoptionSheet';
import LanguageoptionSheet from '../../components/bottomsheet/LanguageoptionSheet';


type Props = {
   height ?: string
   hidePost? :any
   deleteChat ? :any
   block ? :any
   unseved ? :any
}

const ActionSheet2 = forwardRef((Props:any, ref) => {

    const theme = useTheme();
    const {colors}:{colors : any} = theme;

    const rbsheetRef = useRef<any>('');

    const [sheetType, setSheetType ] = useState<any>('');
    
    useImperativeHandle(ref, () => ({

        openSheet : async (value:string) => {
            await setSheetType(value);
            await rbsheetRef.current.open();
        },
        closeSheet() {
            rbsheetRef.current.close();
        }
    
    }));

    return(
        <>
            <RBSheet
                ref={rbsheetRef}
                closeOnDragDown={true}
                height={sheetType === "Songoption" ? 180 :
                        sheetType === "chatroomsinfo" ? 700 :
                        sheetType === "Musicoption" ? 600 :
                        sheetType === "Chatoption" ? 180 :
                        sheetType === "PostShare" ? 600 :
                        sheetType === "Language" ? 270 :
                        sheetType === "Postoption" ? 200 : 200}
                openDuration={100}
                customStyles={{
                    container: {
                        backgroundColor: colors.card,
                        borderTopLeftRadius:10,
                        borderTopRightRadius:10
                    },
                    draggableIcon: {
                        marginTop:10,
                        marginBottom:0,
                        height:5,
                        width:92,
                        backgroundColor: theme.dark ? 'rgba(255,255,255,0.30)' : 'rgba(0, 0, 0, 0.30)',
                    }
                }}
            >
                {(sheetType === "Songoption") &&
                    <Songoption SongoptionRef={rbsheetRef} unseved={Props.unseved}/>
                }
                {(sheetType === "Musicoption") &&
                    <Musicoption MusicoptionRef={rbsheetRef}/>
                }
                {(sheetType === "Chatoption") &&
                    <Chatoption ChatoptionRef={rbsheetRef} deleteChat={Props.deleteChat} block={Props.block}/>
                }
                {(sheetType === "PostShare") &&
                    <PostShare postShareRef={rbsheetRef}/>
                }
                {(sheetType === "chatroomsinfo") &&
                    <Chatroomsinfo ChatroomsRef={rbsheetRef}/>
                }
                {(sheetType === "Language") &&
                    <Language LanguageRef={rbsheetRef} setLanguage={Props.setLanguage}/>
                }
                {(sheetType === "Postoption") &&
                    <Postoption postoptionRef={rbsheetRef} hidePost={Props.hidePost}/>
                }
            </RBSheet>
        </>
    )
});


const Songoption = ({ SongoptionRef,unseved  } : { SongoptionRef : any , unseved: any} ) => {
    return(
        <View>
            <SongoptionSheet
                SongoptionRef={SongoptionRef}
                unseved={unseved}
            />
        </View>
    )
}

const Musicoption = ({ MusicoptionRef } : { MusicoptionRef : any}) => {
    return(
        <View>
            <MusicoptionSheet
                MusicoptionRef={MusicoptionRef}
            />
        </View>
    )
}

const Chatoption = ({ ChatoptionRef, deleteChat,block } : { ChatoptionRef : any , deleteChat: any, block : any}) => {
    return(
        <View>
            <ChatoptionSheet
                ChatoptionRef={ChatoptionRef}
                deleteChat={deleteChat}
                block={block}
            />
        </View>
    )
}

const PostShare = ({ postShareRef } : { postShareRef : any}) => {
    return(
        <View>
            <PostShareSheet
                postShareRef={postShareRef}
            />
        </View>
    )

}

const chatroomsinfo = ({ ChatroomsRef } : { ChatroomsRef : any}) => {
    return(
        <View>
            <Chatroomsinfo
                ChatroomsRef={ChatroomsRef}
            />
        </View>
    )

}

const Language = ({ LanguageRef, setLanguage} : { LanguageRef: any; setLanguage : any}) => {
    return(
        <View>
            <LanguageoptionSheet
                LanguageRef={LanguageRef}
                setLanguage={setLanguage}
            />
        </View>
    )

}

const Postoption = ({ postoptionRef,hidePost } : { postoptionRef : any, hidePost:any}) => {
    return(
        <View>
            <PostoptionSheet
                postoptionRef={postoptionRef}
                hidePost={hidePost}
            />
        </View>
    )

}

export default ActionSheet2;