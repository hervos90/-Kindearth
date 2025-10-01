import React, { useEffect, useState, forwardRef } from 'react';
import { View, FlatList, Dimensions } from 'react-native';
import PostCard from '../../components/PostCard';
import { IMAGES } from '../../constants/theme';
import { useGetPostsQuery } from '../../../features/posts/postApi';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';
import { getPost } from '../../../features/posts/postTypes';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';

const PostList = (props: any, ref: any) => {
  const { width } = Dimensions.get('window');
  const [visiblePosts, setVisiblePosts] = useState<getPost[]>([]);
  const [page, setPage] = useState(1);
  const postsPerPage = 3;

  const [loadingMore, setLoadingMore] = useState(false);

  const { data: ListPost, isLoading } = useGetPostsQuery();
  console.log(ListPost)
  const PostSkeleton = () => {
  return (
    <SkeletonPlaceholder
      borderRadius={4}
      highlightColor="#E0E0E0"   // couleur claire (shimmer)
      backgroundColor="#C0C0C0"  // couleur foncée de base
    >
      <SkeletonPlaceholder.Item flexDirection="row" padding={15}>
        {/* Avatar */}
        <SkeletonPlaceholder.Item width={40} height={40} borderRadius={20} />
        <SkeletonPlaceholder.Item marginLeft={10} flex={1}>
          {/* Nom */}
          <SkeletonPlaceholder.Item width="50%" height={10} />
          {/* Date */}
          <SkeletonPlaceholder.Item marginTop={6} width="30%" height={10} />
        </SkeletonPlaceholder.Item>
      </SkeletonPlaceholder.Item>

      {/* Image du post */}
      <SkeletonPlaceholder.Item
        width={width}
        height={width * 0.6}
        borderRadius={4}
        marginVertical={10}
      />

      {/* Texte */}
      <SkeletonPlaceholder.Item width="90%" height={10} marginBottom={6} />
      <SkeletonPlaceholder.Item width="80%" height={10} marginBottom={6} />
      <SkeletonPlaceholder.Item width="60%" height={10} marginBottom={6} />
    </SkeletonPlaceholder>
  );
};


const PostSkeletonSroll = () => {
  return (
    <SkeletonPlaceholder
      borderRadius={4}
      highlightColor="#E0E0E0"   // couleur claire (shimmer)
      backgroundColor="#C0C0C0"  // couleur foncée de base
    >
      <SkeletonPlaceholder.Item flexDirection="row" padding={15}>
        {/* Avatar */}
        <SkeletonPlaceholder.Item width={40} height={40} borderRadius={20} />
        <SkeletonPlaceholder.Item marginLeft={10} flex={1}>
          {/* Nom */}
          <SkeletonPlaceholder.Item width="50%" height={10} />
          {/* Date */}
          <SkeletonPlaceholder.Item marginTop={6} width="30%" height={10} />
        </SkeletonPlaceholder.Item>
      </SkeletonPlaceholder.Item>


      {/* Texte */}
      <SkeletonPlaceholder.Item width="90%" height={10} marginBottom={6} />
      <SkeletonPlaceholder.Item width="80%" height={10} marginBottom={6} />
      <SkeletonPlaceholder.Item width="60%" height={10} marginBottom={70} />
    </SkeletonPlaceholder>
  );
};

  useEffect(() => {
    if (ListPost) {
      setVisiblePosts(ListPost.slice(0, page * postsPerPage));
    }
  }, [ListPost, page]);

  const loadMorePosts = () => {
    if (ListPost && page * postsPerPage < (ListPost?.length || 0) && !loadingMore) {
      setLoadingMore(true);
      setTimeout(() => {
        setPage(prev => prev + 1);
        setLoadingMore(false);
      }, 500); // simulate network delay
    }
  };

  return (
    <View style={{ flex: 1, marginHorizontal: -15}}>
      {(isLoading || visiblePosts.length === 0) && page === 1 ? (
        // Skeletons pour le chargement initial
        <>
          {Array.from({ length: 3 }).map((_, i) => (
            <PostSkeleton key={i} />
          ))}
        </>
      ) : (
        <FlatList
          data={visiblePosts}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <PostCard
              postId={item.id}
              name={item.author.userName}
              profileimage={
                item.author.profilePicture
                  ? { uri: `http://localhost:3000/uploads/${item.author.profilePicture}` }
                  : IMAGES.defaultprofile
              }
              date={formatDistanceToNow(new Date(item.createdAt), {
                addSuffix: true,
                locale: fr,
              }).replace('environ ', '')}
              postimage={
                Array.isArray(item.media)
                  ? item.media.filter(m => m && m.url).map(m => ({ image: `http://localhost:3000/uploads/${m.url}` }))
                  : []
              }
              like={item._count.like}
              isLike={item.like.length > 0 ? item.like[0].isLike : false}
              comment={item._count.comment}
              posttitle={item.content}
              posttag="#Nature #Photography #Ballon"
              sheetRef={props.sheetRef}
              optionSheet={props.optionSheet}
              hasStory="true"
              caption={item.caption}
              background={item.backgroundColor}
            />
          )}
          
          onEndReached={loadMorePosts}
          onEndReachedThreshold={0.5}
          showsVerticalScrollIndicator={false}
          ListFooterComponent={
            (loadingMore || visiblePosts.length === 0)  ? (
              <View>
                {Array.from({ length: 1 }).map((_, i) => (
                  <PostSkeletonSroll key={`loading-${i}`} />
                ))}
              </View>
            ) : null
          }
        />
      )}
    </View>
  );
};

export default forwardRef(PostList);
