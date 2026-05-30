export default function TabLayout() {
  return (
    <View style={{ flex: 1 }}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: '#FFFFFF',
            borderTopWidth: 1,
            borderColor: '#E5E7EB',
            // remove height constraint for iOS compliance
            paddingBottom: 8,
            paddingTop: 8,
          },
        }}
      />
    </View>
  );
}
