import { useState } from 'react';
import { FlatList, View, StyleSheet, Pressable } from 'react-native';
import { useNavigate } from 'react-router-native';
import { Picker } from '@react-native-picker/picker';
import RepositoryItem from './RepositoryItem';
import useRepositories from '../hooks/useRepositories';

const styles = StyleSheet.create({
  separator: {
    height: 10,
  },
  header: {
    paddingHorizontal: 15,
    paddingVertical: 8,
  },
});

const ORDER_OPTIONS = {
  latest: { orderBy: 'CREATED_AT', orderDirection: 'DESC' },
  highest: { orderBy: 'RATING_AVERAGE', orderDirection: 'DESC' },
  lowest: { orderBy: 'RATING_AVERAGE', orderDirection: 'ASC' },
};

const ItemSeparator = () => <View style={styles.separator} />;

const RepositoryListHeader = ({ selectedOrder, onOrderChange }) => {
  return (
    <View style={styles.header}>
      <Picker selectedValue={selectedOrder} onValueChange={onOrderChange}>
        <Picker.Item label="Latest repositories" value="latest" />
        <Picker.Item label="Highest rated repositories" value="highest" />
        <Picker.Item label="Lowest rated repositories" value="lowest" />
      </Picker>
    </View>
  );
};

export const RepositoryListContainer = ({
  repositories,
  onPressItem,
  selectedOrder,
  onOrderChange,
}) => {
  const repositoryNodes = repositories
    ? repositories.edges.map((edge) => edge.node)
    : [];

  return (
    <FlatList
      data={repositoryNodes}
      ItemSeparatorComponent={ItemSeparator}
      ListHeaderComponent={
        onOrderChange ? (
          <RepositoryListHeader
            selectedOrder={selectedOrder}
            onOrderChange={onOrderChange}
          />
        ) : null
      }
      renderItem={({ item }) => (
        <Pressable onPress={() => onPressItem?.(item.id)}>
          <RepositoryItem item={item} />
        </Pressable>
      )}
      keyExtractor={(item) => item.id}
    />
  );
};

const RepositoryList = () => {
  const [selectedOrder, setSelectedOrder] = useState('latest');
  const { repositories } = useRepositories(ORDER_OPTIONS[selectedOrder]);
  const navigate = useNavigate();

  return (
    <RepositoryListContainer
      repositories={repositories}
      selectedOrder={selectedOrder}
      onOrderChange={setSelectedOrder}
      onPressItem={(id) => navigate(`/repositories/${id}`)}
    />
  );
};

export default RepositoryList;
