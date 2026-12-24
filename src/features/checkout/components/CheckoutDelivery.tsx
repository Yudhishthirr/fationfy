import { Ionicons } from '@expo/vector-icons';
import { Text, TextInput, View } from 'react-native';

export type DeliveryDetails = {
  name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
};

type Props = {
  value: DeliveryDetails;
  onChange: (field: keyof DeliveryDetails, value: string) => void;
};

export default function CheckoutDelivery({
  value,
  onChange,
}: Props) {
  return (
    <View>
      <Text className="mb-3 text-[10px] font-extrabold tracking-[1.5px] text-nova-muted">
        DELIVERY ADDRESS
      </Text>

      <View className="gap-3 rounded-xl bg-[#F2F2EE] p-3">
        <View className="flex-row items-center gap-2">
          <Ionicons name="location-outline" size={17} color="#171815" />
          <Text className="text-[12px] font-extrabold text-nova-ink">
            Delivery details
          </Text>
        </View>

        <TextInput
          value={value.name}
          onChangeText={(text) => onChange('name', text)}
          placeholder="Full name"
          placeholderTextColor="#85867F"
          className="h-10 rounded-lg bg-white px-3 text-xs text-nova-ink"
        />

        <TextInput
          value={value.phone}
          onChangeText={(text) => onChange('phone', text)}
          placeholder="10-digit phone number"
          placeholderTextColor="#85867F"
          keyboardType="phone-pad"
          maxLength={10}
          className="h-10 rounded-lg bg-white px-3 text-xs text-nova-ink"
        />

        <TextInput
          value={value.address}
          onChangeText={(text) => onChange('address', text)}
          placeholder="House no., street, area"
          placeholderTextColor="#85867F"
          multiline
          numberOfLines={3}
          textAlignVertical="top"
          className="min-h-[76px] rounded-lg bg-white px-3 py-3 text-xs text-nova-ink"
        />

        <TextInput
          value={value.city}
          onChangeText={(text) => onChange('city', text)}
          placeholder="City"
          placeholderTextColor="#85867F"
          className="h-10 rounded-lg bg-white px-3 text-xs text-nova-ink"
        />

        <TextInput
          value={value.state}
          onChangeText={(text) => onChange('state', text)}
          placeholder="State"
          placeholderTextColor="#85867F"
          className="h-10 rounded-lg bg-white px-3 text-xs text-nova-ink"
        />

        <TextInput
          value={value.pincode}
          onChangeText={(text) => onChange('pincode', text)}
          placeholder="6-digit PIN code"
          placeholderTextColor="#85867F"
          keyboardType="number-pad"
          maxLength={6}
          className="h-10 rounded-lg bg-white px-3 text-xs text-nova-ink"
        />
      </View>
    </View>
  );
}