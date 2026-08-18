import React, { useState } from 'react';
import {
  X,
  MapPin,
  Plus,
  Edit2,
  Trash2,
  Check,
  Home,
  Store,
  Phone,
  User,
  Hash,
  Building,
  CheckCircle2,
  Keyboard,
} from 'lucide-react';
import { AddressItem, AddressType, UserProfile } from '../../types';
import { PhoneKeypad } from '../common/PhoneKeypad';

interface DeliveryAddressModalProps {
  isOpen: boolean;
  user: UserProfile;
  onClose: () => void;
  onSaveUser: (updatedUser: Partial<UserProfile>) => void;
}

export const DeliveryAddressModal: React.FC<DeliveryAddressModalProps> = ({
  isOpen,
  user,
  onClose,
  onSaveUser,
}) => {
  // Initial addresses fallback
  const initialAddresses: AddressItem[] = (user.addresses && user.addresses.length > 0)
    ? user.addresses
    : [
        {
          id: 'addr-1',
          name: user.name || 'Ashif K',
          phone: user.phone || '8123456789',
          alternatePhone: '9876543210',
          houseOrShopNumber: 'Flat 402, Royal Palms',
          areaLocality: 'MG Road, Near Metro Station',
          city: 'Bengaluru',
          state: 'Karnataka',
          pincode: '560001',
          type: 'House',
          isDefault: true,
        },
        {
          id: 'addr-2',
          name: 'Ashif K (Store)',
          phone: user.phone || '8123456789',
          alternatePhone: '',
          houseOrShopNumber: 'Shop #12, 3BS Bags Retail Hub',
          areaLocality: 'Indiranagar 100ft Road',
          city: 'Bengaluru',
          state: 'Karnataka',
          pincode: '560038',
          type: 'Shop',
          isDefault: false,
        },
      ];

  const [addresses, setAddresses] = useState<AddressItem[]>(initialAddresses);
  const [viewMode, setViewMode] = useState<'list' | 'add' | 'edit'>('list');
  const [editingAddressId, setEditingAddressId] = useState<string | null>(null);

  // Form State
  const [fullName, setFullName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [alternatePhone, setAlternatePhone] = useState('');
  const [houseOrShopNumber, setHouseOrShopNumber] = useState('');
  const [areaLocality, setAreaLocality] = useState('');
  const [city, setCity] = useState('Bengaluru');
  const [pincode, setPincode] = useState('560001');
  const [addressType, setAddressType] = useState<AddressType>('House');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Phone Keypad State
  const [activePhoneKeypad, setActivePhoneKeypad] = useState<'contact' | 'alternate' | null>(null);

  if (!isOpen) return null;

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2000);
  };

  const handleStartAdd = () => {
    setFullName(user.name || '');
    setContactNumber(user.phone?.replace(/\D/g, '').slice(-10) || '8123456789');
    setAlternatePhone('');
    setHouseOrShopNumber('');
    setAreaLocality('');
    setCity('Bengaluru');
    setPincode('560001');
    setAddressType('House');
    setEditingAddressId(null);
    setViewMode('add');
  };

  const handleStartEdit = (addr: AddressItem) => {
    setFullName(addr.name);
    setContactNumber(addr.phone);
    setAlternatePhone(addr.alternatePhone || '');
    setHouseOrShopNumber(addr.houseOrShopNumber);
    setAreaLocality(addr.areaLocality);
    setCity(addr.city || 'Bengaluru');
    setPincode(addr.pincode || '560001');
    setAddressType(addr.type || 'House');
    setEditingAddressId(addr.id);
    setViewMode('edit');
  };

  const handleDelete = (id: string) => {
    const next = addresses.filter((a) => a.id !== id);
    if (next.length > 0 && !next.some((a) => a.isDefault)) {
      next[0].isDefault = true;
    }
    setAddresses(next);
    onSaveUser({ addresses: next });
    showToast('Address removed successfully');
  };

  const handleSetDefault = (id: string) => {
    const next = addresses.map((a) => ({
      ...a,
      isDefault: a.id === id,
    }));
    setAddresses(next);
    onSaveUser({ addresses: next });
    showToast('Default delivery address updated');
  };

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !contactNumber.trim() || !houseOrShopNumber.trim() || !areaLocality.trim()) {
      showToast('Please fill all required address fields');
      return;
    }

    if (viewMode === 'add') {
      const newAddr: AddressItem = {
        id: `addr-${Date.now()}`,
        name: fullName.trim(),
        phone: contactNumber.trim(),
        alternatePhone: alternatePhone.trim() || undefined,
        houseOrShopNumber: houseOrShopNumber.trim(),
        areaLocality: areaLocality.trim(),
        city: city.trim() || 'Bengaluru',
        state: 'Karnataka',
        pincode: pincode.trim() || '560001',
        type: addressType,
        isDefault: addresses.length === 0,
      };
      const next = [newAddr, ...addresses];
      setAddresses(next);
      onSaveUser({ addresses: next });
      showToast('New address added successfully!');
    } else if (viewMode === 'edit' && editingAddressId) {
      const next = addresses.map((a) =>
        a.id === editingAddressId
          ? {
              ...a,
              name: fullName.trim(),
              phone: contactNumber.trim(),
              alternatePhone: alternatePhone.trim() || undefined,
              houseOrShopNumber: houseOrShopNumber.trim(),
              areaLocality: areaLocality.trim(),
              city: city.trim() || 'Bengaluru',
              pincode: pincode.trim() || '560001',
              type: addressType,
            }
          : a
      );
      setAddresses(next);
      onSaveUser({ addresses: next });
      showToast('Address updated successfully!');
    }

    setViewMode('list');
  };

  return (
    <div
      id="delivery-address-modal-overlay"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="bg-white rounded-t-3xl sm:rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-stone-200 max-h-[90vh] overflow-y-auto animate-slide-up relative">
        {/* Toast */}
        {toastMessage && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 bg-stone-900 text-white px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 shadow-lg animate-fade-in">
            <CheckCircle2 className="w-4 h-4 text-amber-400" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-stone-100 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-200">
              <MapPin className="w-5 h-5 stroke-[2]" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-stone-900">
                {viewMode === 'list'
                  ? 'Delivery Address'
                  : viewMode === 'add'
                  ? 'Add New Delivery Address'
                  : 'Edit Delivery Address'}
              </h2>
              <p className="text-xs text-stone-500">
                {viewMode === 'list'
                  ? 'Manage your saved delivery destinations'
                  : 'Enter delivery location details'}
              </p>
            </div>
          </div>

          <button
            id="delivery-address-close-btn"
            onClick={onClose}
            className="p-1.5 rounded-full bg-stone-100 text-stone-600 hover:bg-stone-200 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5 stroke-[2]" />
          </button>
        </div>

        {viewMode === 'list' ? (
          /* List of Saved Addresses */
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-stone-900 uppercase tracking-wider">
                Saved Addresses ({addresses.length})
              </span>
              <button
                id="add-new-address-btn"
                onClick={handleStartAdd}
                className="bg-amber-400 hover:bg-amber-500 text-stone-950 text-xs font-extrabold px-3 py-2 rounded-xl flex items-center gap-1.5 shadow-2xs transition-all active:scale-95 cursor-pointer"
              >
                <Plus className="w-4 h-4 stroke-[2.5]" />
                <span>Add New Address</span>
              </button>
            </div>

            {addresses.length === 0 ? (
              <div className="text-center py-12 bg-stone-50 rounded-2xl border border-dashed border-stone-300 p-6">
                <MapPin className="w-10 h-10 text-stone-400 mx-auto mb-2" />
                <h4 className="text-sm font-bold text-stone-800">No saved addresses yet</h4>
                <p className="text-xs text-stone-500 mt-1">
                  Add your House or Shop address for seamless delivery.
                </p>
                <button
                  onClick={handleStartAdd}
                  className="mt-4 bg-stone-900 text-white text-xs font-bold px-4 py-2 rounded-xl"
                >
                  Add Address Now
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {addresses.map((addr) => {
                  const isShop = addr.type === 'Shop';
                  return (
                    <div
                      key={addr.id}
                      id={`address-card-${addr.id}`}
                      className={`rounded-2xl p-4 border transition-all ${
                        addr.isDefault
                          ? 'bg-amber-50/40 border-amber-400 shadow-xs'
                          : 'bg-white border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      {/* Top row with Tag and Actions */}
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-0.5 rounded-md ${
                              isShop
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-emerald-100 text-emerald-800'
                            }`}
                          >
                            {isShop ? (
                              <Store className="w-3.5 h-3.5" />
                            ) : (
                              <Home className="w-3.5 h-3.5" />
                            )}
                            <span>{addr.type}</span>
                          </span>

                          {addr.isDefault && (
                            <span className="text-[10px] font-black uppercase tracking-wider bg-amber-400 text-stone-950 px-2 py-0.5 rounded-md">
                              DEFAULT
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-1">
                          <button
                            id={`edit-address-${addr.id}`}
                            onClick={() => handleStartEdit(addr)}
                            className="p-1.5 text-stone-600 hover:text-amber-600 hover:bg-stone-100 rounded-lg transition-colors"
                            title="Edit Address"
                          >
                            <Edit2 className="w-4 h-4 stroke-[2]" />
                          </button>
                          {addresses.length > 1 && (
                            <button
                              id={`delete-address-${addr.id}`}
                              onClick={() => handleDelete(addr.id)}
                              className="p-1.5 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Delete Address"
                            >
                              <Trash2 className="w-4 h-4 stroke-[2]" />
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Recipient Details */}
                      <div className="mt-2 text-xs">
                        <h4 className="font-extrabold text-stone-900 text-sm">{addr.name}</h4>
                        <p className="text-stone-700 font-medium mt-0.5">
                          {addr.houseOrShopNumber}, {addr.areaLocality}
                        </p>
                        <p className="text-stone-500 mt-0.5">
                          {addr.city}, {addr.state} - <span className="font-bold text-stone-700">{addr.pincode}</span>
                        </p>
                        <div className="mt-2 pt-2 border-t border-stone-100 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-stone-600">
                          <span className="flex items-center gap-1 font-bold text-stone-900">
                            <Phone className="w-3 h-3 text-amber-600" />
                            +91 {addr.phone}
                          </span>
                          {addr.alternatePhone && (
                            <span className="flex items-center gap-1 text-stone-500">
                              Alt: +91 {addr.alternatePhone}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Default Toggle Button */}
                      {!addr.isDefault && (
                        <div className="mt-3 pt-2 border-t border-stone-100/80 flex justify-end">
                          <button
                            id={`set-default-btn-${addr.id}`}
                            onClick={() => handleSetDefault(addr.id)}
                            className="text-[11px] font-bold text-amber-600 hover:text-amber-700 hover:underline"
                          >
                            Set as Default Delivery Address
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          /* Add / Edit Form */
          <form onSubmit={handleSubmitForm} className="space-y-3.5 animate-fade-in">
            {/* Address Type Selector [House] [Shop] */}
            <div>
              <label className="block text-xs font-extrabold text-stone-900 mb-1.5 uppercase tracking-wider">
                Select Address Type
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  id="select-type-house"
                  onClick={() => setAddressType('House')}
                  className={`py-3 px-4 rounded-xl border flex items-center justify-center gap-2 font-bold text-xs transition-all cursor-pointer ${
                    addressType === 'House'
                      ? 'bg-amber-400 text-stone-950 border-amber-400 shadow-xs font-black'
                      : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                  }`}
                >
                  <Home className="w-4 h-4 stroke-[2.2]" />
                  <span>[ House ]</span>
                </button>

                <button
                  type="button"
                  id="select-type-shop"
                  onClick={() => setAddressType('Shop')}
                  className={`py-3 px-4 rounded-xl border flex items-center justify-center gap-2 font-bold text-xs transition-all cursor-pointer ${
                    addressType === 'Shop'
                      ? 'bg-amber-400 text-stone-950 border-amber-400 shadow-xs font-black'
                      : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                  }`}
                >
                  <Store className="w-4 h-4 stroke-[2.2]" />
                  <span>[ Shop ]</span>
                </button>
              </div>
            </div>

            {/* Full Name */}
            <div>
              <label className="block text-xs font-bold text-stone-900 mb-1">
                Enter your full name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="input-address-name"
                  type="text"
                  placeholder="e.g. Ashif K"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl pl-10 pr-3 py-2.5 text-xs outline-none focus:border-amber-400 focus:bg-white"
                  required
                />
              </div>
            </div>

            {/* Contact Number with On-Screen Keypad */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold text-stone-900">
                  Enter your contact number (10-digit) <span className="text-red-500">*</span>
                </label>
                <button
                  type="button"
                  id="open-contact-keypad-btn"
                  onClick={() => setActivePhoneKeypad('contact')}
                  className="text-[11px] font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200"
                >
                  <Keyboard className="w-3.5 h-3.5" />
                  <span>Number Pad</span>
                </button>
              </div>
              <div className="relative flex items-center">
                <span className="absolute left-3.5 text-xs font-bold text-stone-500">🇮🇳 +91</span>
                <input
                  id="input-contact-number"
                  type="tel"
                  maxLength={10}
                  placeholder="10-digit mobile number"
                  value={contactNumber}
                  onChange={(e) => setContactNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  onClick={() => {
                    if (!contactNumber) setActivePhoneKeypad('contact');
                  }}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl pl-16 pr-10 py-2.5 text-xs font-mono font-bold outline-none focus:border-amber-400 focus:bg-white"
                  required
                />
                <button
                  type="button"
                  onClick={() => setActivePhoneKeypad('contact')}
                  className="absolute right-2 p-1 text-stone-400 hover:text-stone-700"
                  title="Open on-screen number pad"
                >
                  <Keyboard className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Alternate Mobile Number (Optional) */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold text-stone-900">
                  Alternate mobile number <span className="text-stone-400 font-normal">(optional)</span>
                </label>
                <button
                  type="button"
                  id="open-alt-phone-keypad-btn"
                  onClick={() => setActivePhoneKeypad('alternate')}
                  className="text-[11px] font-bold text-amber-600 hover:text-amber-700 flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200"
                >
                  <Keyboard className="w-3.5 h-3.5" />
                  <span>Number Pad</span>
                </button>
              </div>
              <div className="relative flex items-center">
                <span className="absolute left-3.5 text-xs font-bold text-stone-500">🇮🇳 +91</span>
                <input
                  id="input-alt-contact-number"
                  type="tel"
                  maxLength={10}
                  placeholder="Optional 10-digit mobile"
                  value={alternatePhone}
                  onChange={(e) => setAlternatePhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl pl-16 pr-10 py-2.5 text-xs font-mono outline-none focus:border-amber-400 focus:bg-white"
                />
                <button
                  type="button"
                  onClick={() => setActivePhoneKeypad('alternate')}
                  className="absolute right-2 p-1 text-stone-400 hover:text-stone-700"
                  title="Open on-screen number pad"
                >
                  <Keyboard className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* House / Shop Number */}
            <div>
              <label className="block text-xs font-bold text-stone-900 mb-1">
                House / Shop number <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Building className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="input-house-shop-no"
                  type="text"
                  placeholder={
                    addressType === 'Shop'
                      ? 'e.g. Shop #12, Ground Floor, Commercial Complex'
                      : 'e.g. Flat 402, Royal Palms Apartment'
                  }
                  value={houseOrShopNumber}
                  onChange={(e) => setHouseOrShopNumber(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl pl-10 pr-3 py-2.5 text-xs outline-none focus:border-amber-400 focus:bg-white"
                  required
                />
              </div>
            </div>

            {/* Area / Locality */}
            <div>
              <label className="block text-xs font-bold text-stone-900 mb-1">
                Area / locality <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="input-area-locality"
                  type="text"
                  placeholder="e.g. MG Road, Near Metro Station, Central Bengaluru"
                  value={areaLocality}
                  onChange={(e) => setAreaLocality(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl pl-10 pr-3 py-2.5 text-xs outline-none focus:border-amber-400 focus:bg-white"
                  required
                />
              </div>
            </div>

            {/* City & Pincode */}
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs font-bold text-stone-900 mb-1">City</label>
                <input
                  id="input-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2.5 text-xs outline-none focus:border-amber-400 focus:bg-white"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-900 mb-1">Pincode</label>
                <input
                  id="input-pincode"
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2.5 text-xs outline-none focus:border-amber-400 focus:bg-white"
                  required
                />
              </div>
            </div>

            {/* Form Buttons */}
            <div className="pt-3 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                id="cancel-address-btn"
                onClick={() => setViewMode('list')}
                className="bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold py-3 rounded-xl transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                id="save-address-btn"
                className="bg-amber-400 hover:bg-amber-500 text-stone-950 font-black text-xs py-3 rounded-xl shadow-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                {viewMode === 'add' ? 'Save Address' : 'Update Address'}
              </button>
            </div>
          </form>
        )}

        {/* 10-Digit On-Screen Keypad Modal */}
        {activePhoneKeypad && (
          <PhoneKeypad
            isOpen={true}
            title={
              activePhoneKeypad === 'contact'
                ? 'Enter Contact Number (10-Digit)'
                : 'Enter Alternate Mobile Number'
            }
            initialValue={
              activePhoneKeypad === 'contact' ? contactNumber : alternatePhone
            }
            onClose={() => setActivePhoneKeypad(null)}
            onApply={(newPhone) => {
              if (activePhoneKeypad === 'contact') {
                setContactNumber(newPhone);
              } else {
                setAlternatePhone(newPhone);
              }
              setActivePhoneKeypad(null);
            }}
          />
        )}
      </div>
    </div>
  );
};
