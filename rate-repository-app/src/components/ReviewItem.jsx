import { View, StyleSheet, Pressable } from 'react-native';
import { format } from 'date-fns';
import Text from './Text';
import theme from '../theme';

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.textWhite,
    padding: 15,
    gap: 15,
  },
  row: {
    flexDirection: 'row',
    gap: 15,
  },
  ratingCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    gap: 4,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    borderRadius: 4,
    paddingVertical: 12,
    alignItems: 'center',
  },
  viewButton: {
    backgroundColor: theme.colors.primary,
  },
  deleteButton: {
    backgroundColor: theme.colors.error,
  },
});

const ReviewItem = ({
  review,
  title,
  showActions = false,
  onViewRepository,
  onDeleteReview,
}) => {
  const formattedDate = format(new Date(review.createdAt), 'dd MMM yyyy');
  const heading = title ?? review.user?.username;

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={styles.ratingCircle}>
          <Text color="primary" fontWeight="bold" fontSize="subheading">
            {review.rating}
          </Text>
        </View>
        <View style={styles.content}>
          <Text fontWeight="bold" fontSize="subheading">
            {heading}
          </Text>
          <Text color="textSecondary">{formattedDate}</Text>
          <Text>{review.text}</Text>
        </View>
      </View>
      {showActions && (
        <View style={styles.actionsRow}>
          <Pressable
            style={[styles.actionButton, styles.viewButton]}
            onPress={onViewRepository}
          >
            <Text color="textWhite" fontWeight="bold">
              View repository
            </Text>
          </Pressable>
          <Pressable
            style={[styles.actionButton, styles.deleteButton]}
            onPress={onDeleteReview}
          >
            <Text color="textWhite" fontWeight="bold">
              Delete review
            </Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

export default ReviewItem;
