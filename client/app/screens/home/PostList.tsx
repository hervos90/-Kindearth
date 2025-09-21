import React, { useEffect, useRef, useState, forwardRef, useImperativeHandle } from 'react';
import { View, FlatList } from 'react-native';
import PostCard from '../../components/PostCard';
import { IMAGES, SIZES, VIDEO } from '../../constants/theme';
import { useGetPostsQuery } from "../../../features/posts/postApi";
import { formatDistanceToNow } from 'date-fns'
import { fr } from 'date-fns/locale'
import { getPost } from "../../../features/posts/postTypes";


const PostList = (props:any, ref:any) => {

    const [visibleBoxes, setVisibleBoxes] = useState<any>([]);
    const { data: ListPost, isLoading, isError } = useGetPostsQuery()


    // useEffect(() => {
    //    const test =  useGetPostsQuery(); 
    //     console.log(test);
    // }, []); 

     
    // useImperativeHandle(ref, () => ({
    //     handleScroll: (e:any) => { handleScroll(e) }
    // }))

    // const handleScroll = (event:any) => {
    //     const scrollY = event.nativeEvent.contentOffset.y;

    //     const visibleBoxIds = postList
    //         .map((box) => {
    //             const boxRef = boxRefs.current[box.id];
    //             if (!boxRef) return null;
    //             const boxY = boxRef.y;
    //             const boxHeight = boxRef.height;

    //             if (boxY < scrollY + SIZES.height / 1.5 && boxY + boxHeight > scrollY) {
    //                 return box.id;
    //             }

    //             return null;
    //         })
    //         .filter((id) => id !== null);

    //     setVisibleBoxes(visibleBoxIds);
    // };

    // const boxRefs = useRef({});

    // const handleBoxLayout = (id:any) => (event:any) => {
    //     const pageY = event.nativeEvent.layout.y;
    //     const height = event.nativeEvent.layout.height;
    //     boxRefs.current[id] = { y: pageY, height };
    // };

    // const hervos = [
    //     { image: IMAGES.profilepic12 }
    // ];

    // const testfile = [
    //     { image: "http://localhost:3000/uploads/04.jpg" },
    //     { image: "http://localhost:3000/uploads/04.jpg" }
    // ];

    const [visiblePosts, setVisiblePosts] = useState<getPost[]>([]);
    const [page, setPage] = useState(1);
    const postsPerPage = 3;

    useEffect(() => {
        if (ListPost) {
            setVisiblePosts(ListPost.slice(0, page * postsPerPage));
        }
    }, [ListPost, page]);

    // const loadMorePosts = () => {
    //     if (page * postsPerPage < ListPost.length) {
    //         setPage(prev => prev + 1);
    //     }
    // };

    const loadMorePosts = () => {
        if (ListPost && page * postsPerPage < ListPost.length) {
            setPage(prev => prev + 1);
        }
    };


    return (
         <View  style={{flex:1}}>
              <FlatList
                data={visiblePosts}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <PostCard
                        id={item.id}
                        name={item.author.userName}
                        profileimage={
                            item.profileimage
                                ? { uri: `http://localhost:3000/uploads/${item.profileimage}` }
                                : IMAGES.defaultprofile // Image par défaut si aucune n'est fournie
                        }
                        date={formatDistanceToNow(new Date(item.createdAt), { addSuffix: true, locale: fr }).replace('environ ', '')}
                                                    // postimage={testfile}

                        postimage={Array.isArray(item.media)
                                                        ? item.media
                                                            .filter(m => m && m.url) // S'assure que l'objet media et son URL existent
                                                            .map(m => ({
                                                                image: `http://localhost:3000/uploads/${m.url}`
                                                            }))
                                                        : []}
                        like={item._count.like}
                        comment={item._count.comment}
                        posttitle={item.content}
                        posttag="#Nature #Photography #Ballon"
                        sheetRef={props.sheetRef}
                        optionSheet={props.optionSheet}
                        hasStory = "true"
                        // reelsvideo = "VIDEO.video1"
                        caption={item.caption}
                        background={item.backgroundColor}
                        visibleBoxes={visibleBoxes}
                        
                    />
               )}
                onEndReached={loadMorePosts}          // quand on atteint le bas, on charge plus
                onEndReachedThreshold={0.5}           // déclenche quand on est à 50% du bas
                // ListFooterComponent={renderFooter}    // loader au bas
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ marginHorizontal: 15}}
            />
        </View>
        )
}
export default forwardRef(PostList);