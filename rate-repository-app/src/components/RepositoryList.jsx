import { useState } from 'react';
import {
  FlatList,
  View,
  StyleSheet,
  Pressable,
  TextInput,
} from 'react-native';
import { useNavigate } from 'react-router-native';
import { Picker } from '@react-native-picker/picker';
import { useDebounce } from 'use-debounce';
import RepositoryItem from './RepositoryItem';
import useRepositories from '../hooks/useRepositories';
import theme from '../theme';

const styles = StyleSheet.create({
  separator: {
    height: 10,
  },
  header: {
    paddingHorizontal: 15,
    paddingTop: 12,
    paddingBottom: 4,
    gap: 8,
  },
  searchInput: {
    backgroundColor: theme.colors.textWhite,
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 4,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: theme.fontSizes.body,
    color: theme.colors.textPrimary,
  },
});

const ORDER_OPTIONS = {
  latest: { orderBy: 'CREATED_AT', orderDirection: 'DESC' },
  highest: { orderBy: 'RATING_AVERAGE', orderDirection: 'DESC' },
  lowest: { orderBy: 'RATING_AVERAGE', orderDirection: 'ASC' },
};

const ItemSeparator = () => <View style={styles.separator} />;

const RepositoryListHeader = ({
  selectedOrder,
  onOrderChange,
  searchKeyword,
  onSearchChange,
}) => {
  return (
    <View style={styles.header}>
      <TextInput
        style={styles.searchInput}
        placeholder="Search repositories..."
        value={searchKeyword}
        onChangeText={onSearchChange}
      />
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
  onEndReached,
  selectedOrder,
  onOrderChange,
  searchKeyword,
  onSearchChange,
}) => {
  const repositoryNodes = repositories
    ? repositories.edges.map((edge) => edge.node)
    : [];

  return (
    <FlatList
      data={repositoryNodes}
      ItemSeparatorComponent={ItemSeparator}
      onEndReached={onEndReached}
      onEndReachedThreshold={0.5}
      ListHeaderComponent={
        onOrderChange ? (
          <RepositoryListHeader
            selectedOrder={selectedOrder}
            onOrderChange={onOrderChange}
            searchKeyword={searchKeyword}
            onSearchChange={onSearchChange}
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
  const [searchKeyword, setSearchKeyword] = useState('');
  const [debouncedSearchKeyword] = useDebounce(searchKeyword, 500);

  const { repositories, fetchMore } = useRepositories({
    first: 8,
    ...ORDER_OPTIONS[selectedOrder],
    searchKeyword: debouncedSearchKeyword,
  });
  const navigate = useNavigate();

  return (
    <RepositoryListContainer
      repositories={repositories}
      onEndReached={fetchMore}
      selectedOrder={selectedOrder}
      onOrderChange={setSelectedOrder}
      searchKeyword={searchKeyword}
      onSearchChange={setSearchKeyword}
      onPressItem={(id) => navigate(`/repositories/${id}`)}
    />
  );
};

export default RepositoryList;
