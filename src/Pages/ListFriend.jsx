import { useState } from "react";
import { FaUserPlus, FaUserFriends, FaMoneyBillWave, FaTimes } from "react-icons/fa";
import abubakerpic from "/abubaker.png";
import amarapic from "/Amara.png";
import first from "/Default.png";
import elyaspic from "/elyas.png";

const initialFriends = [
  { id: 51678, name: "Elyas", image: elyaspic, balance: -7 },
  { id: 11234, name: "Ezam", image: abubakerpic, balance: 20 },
  { id: 5678, name: "Amara", image: amarapic, balance: 0 },
];

function Button({ children, onClick, className }) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1 bg-orange-200 text-orange-900 font-semibold rounded-lg shadow hover:bg-orange-300 transition ${className}`}
    >
      {children}
    </button>
  );
}

function ListFriend() {
  const [friends, setFriends] = useState(initialFriends);
  const [showAddFriend, setShowAddFriend] = useState(false);
  const [selectedFriend, setSelectedFriend] = useState(null);

  function handlShowAddFriend() {
    setShowAddFriend((prev) => !prev);
  }
  function handleAddFriend(friend) {
    setFriends((prev) => [...prev, friend]);
    setShowAddFriend(false);
  }
  function handleSelection(friend) {
    setSelectedFriend((cur) => (cur?.id === friend.id ? null : friend));
    setShowAddFriend(false);
  }
  function handleSplitbill(value) {
    setFriends(
      friends.map((friend) =>
        friend.id === selectedFriend.id
          ? { ...friend, balance: friend.balance + value }
          : friend
      )
    );
    setSelectedFriend(null);
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row p-6 gap-6">
      {/* Sidebar */}
      <div className="md:w-1/3 bg-white rounded-xl shadow-lg p-6 flex flex-col gap-6">
        <h1 className="text-3xl font-bold text-orange-700 text-center mb-4 flex items-center justify-center gap-2">
          <FaUserFriends /> SplitWiseMate
        </h1>

        <FriendsList
          friends={friends}
          selectedFriend={selectedFriend}
          onSelection={handleSelection}
        />

        <Button onClick={handlShowAddFriend} className="flex items-center justify-center gap-2">
          <FaUserPlus /> {showAddFriend ? "Close" : "Add Friend"}
        </Button>
      </div>

      {/* Split Bill Form */}
      {selectedFriend && (
        <div className="md:w-2/3">
          <FormSplitBill
            selectedFriend={selectedFriend}
            onSplitBill={handleSplitbill}
          />
        </div>
      )}

      {/* Add Friend Modal */}
      {showAddFriend && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <FormAddFriend onAddFriend={handleAddFriend} onCancel={() => setShowAddFriend(false)} />
        </div>
      )}
    </div>
  );
}

export default ListFriend;

// --- Friends List ---
function FriendsList({ friends, onSelection, selectedFriend }) {
  return (
    <ul className="flex flex-col gap-4">
      {friends.map((friend) => (
        <Friend
          key={friend.id}
          friend={friend}
          selectedFriend={selectedFriend}
          onSelection={onSelection}
        />
      ))}
    </ul>
  );
}

function Friend({ friend, onSelection, selectedFriend }) {
  const isSelected = selectedFriend?.id === friend.id;
  return (
    <li
      className={`flex items-center justify-between p-4 rounded-xl shadow hover:shadow-md transition bg-white ${
        isSelected ? "border-2 border-orange-300" : ""
      }`}
    >
      <div className="flex items-center gap-4">
        <img
          src={friend.image}
          alt={friend.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <h5 className="font-semibold text-gray-800">{friend.name}</h5>
          {friend.balance < 0 && (
            <p className="text-red-500 text-sm font-medium">
              {friend.name} owes you {Math.abs(friend.balance)}€
            </p>
          )}
          {friend.balance > 0 && (
            <p className="text-orange-600 text-sm font-medium">
              You owe {friend.name} {Math.abs(friend.balance)}€
            </p>
          )}
          {friend.balance === 0 && (
            <p className="text-gray-500 text-sm">You and {friend.name} are even</p>
          )}
        </div>
      </div>
      <Button className="px-3 py-1 text-sm" onClick={() => onSelection(friend)}>
        {isSelected ? "Close" : "Select"}
      </Button>
    </li>
  );
}

// --- Add Friend Form ---
function FormAddFriend({ onAddFriend, onCancel }) {
  const [name, setName] = useState("");
  const [image, setImage] = useState(first);

  function handleSubmit(e) {
    e.preventDefault();
    if (!name || !image) return;
    const newFriend = { id: crypto.randomUUID(), name, image, balance: 0 };
    onAddFriend(newFriend);
    setName("");
    setImage(first);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow-lg p-6 w-80 flex flex-col gap-4 relative"
    >
      <button
        type="button"
        onClick={onCancel}
        className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
      >
        <FaTimes />
      </button>
      <h2 className="text-xl font-bold text-orange-700 text-center">Add New Friend</h2>
      <input
        type="text"
        placeholder="Friend Name"
        className="p-2 rounded-lg border border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-300"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Image URL"
        className="p-2 rounded-lg border border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-300"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />
      <div className="flex gap-2">
        <Button type="submit" className="flex-1">Add</Button>
        <Button type="button" className="bg-gray-300 text-gray-700 hover:bg-gray-400 flex-1" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}

// --- Split Bill Form ---
function FormSplitBill({ selectedFriend, onSplitBill }) {
  const [bill, setBill] = useState("");
  const [paidByUser, setPaidByUser] = useState("");
  const paidByFriend = bill ? bill - paidByUser : "";
  const [whoIsPaying, setWhoIsPaying] = useState("user");

  function handleSubmit(e) {
    e.preventDefault();
    if (!bill || !paidByUser) return;
    onSplitBill(whoIsPaying === "user" ? paidByFriend : -paidByUser);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow-lg p-6 flex flex-col gap-4"
    >
      <h2 className="text-xl font-semibold text-orange-700 mb-4 flex items-center gap-2">
        <FaMoneyBillWave /> Split a bill with {selectedFriend.name}
      </h2>
      <input
        type="number"
        placeholder="Bill Value"
        className="p-2 rounded-lg border border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-300"
        value={bill}
        onChange={(e) => setBill(Number(e.target.value))}
      />
      <input
        type="number"
        placeholder="Your Expense"
        className="p-2 rounded-lg border border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-300"
        value={paidByUser}
        onChange={(e) =>
          setPaidByUser(Number(e.target.value) > bill ? paidByUser : Number(e.target.value))
        }
      />
      <input
        type="number"
        disabled
        value={paidByFriend}
        className="p-2 rounded-lg border border-orange-200 bg-gray-100"
      />
      <select
        className="p-2 rounded-lg border border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-300"
        value={whoIsPaying}
        onChange={(e) => setWhoIsPaying(e.target.value)}
      >
        <option value="user">You</option>
        <option value="friend">{selectedFriend.name}</option>
      </select>
      <Button>Split Bill</Button>
    </form>
  );
}
