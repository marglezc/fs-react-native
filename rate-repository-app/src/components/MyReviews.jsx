import { FlatList, View, StyleSheet, Alert } from 'react-native';
import { useNavigate } from 'react-router-native';
import { useQuery } from '@apollo/client/react';
import ReviewItem from './ReviewItem';
import { ME } from '../graphql/queries';
import useDeleteReview from '../hooks/useDeleteReview';

const styles = StyleSheet.create({
  separator: {
    height: 10,
  },
});

const ItemSeparator = () => <View style={styles.separator} />;

const MyReviews = () => {
  const navigate = useNavigate();
  const [deleteReview] = useDeleteReview();
  const { data, refetch } = useQuery(ME, {
    variables: { includeReviews: true },
    fetchPolicy: 'cache-and-network',
  });

  const reviews = data?.me?.reviews
    ? data.me.reviews.edges.map((edge) => edge.node)
    : [];

  const handleDelete = (id) => {
    Alert.alert(
      'Delete review',
      'Are you sure you want to delete this review?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          onPress: async () => {
            try {
              await deleteReview(id);
              refetch();
            } catch (e) {
              console.log(e);
            }
          },
        },
      ],
    );
  };

  return (
    <FlatList
      data={reviews}
      renderItem={({ item }) => (
        <ReviewItem
          review={item}
          title={item.repository?.fullName}
          showActions
          onViewRepository={() => navigate(`/repositories/${item.repositoryId}`)}
          onDeleteReview={() => handleDelete(item.id)}
        />
      )}
      keyExtractor={({ id }) => id}
      ItemSeparatorComponent={ItemSeparator}
    />
  );
};

export default MyReviews;
