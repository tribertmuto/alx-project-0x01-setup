import { UserProps } from "@/interfaces";

const UserCard: React.FC<UserProps> = ({ 
  id, 
  name, 
  username, 
  email, 
  address, 
  phone, 
  website, 
  company 
}) => {
  return (
    <div className="max-w-sm mx-auto my-6 p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
      <div className="mb-4">
        <h2 className="text-2xl font-semibold text-gray-800">{name}</h2>
        <p className="text-gray-600">@{username}</p>
      </div>
      
      <div className="space-y-2 text-sm">
        <p className="text-gray-600">
          <span className="font-medium">Email:</span> {email}
        </p>
        <p className="text-gray-600">
          <span className="font-medium">Phone:</span> {phone}
        </p>
        <p className="text-gray-600">
          <span className="font-medium">Website:</span> {website}
        </p>
        <p className="text-gray-600">
          <span className="font-medium">Address:</span> {address.street}, {address.suite}, {address.city}
        </p>
        <p className="text-gray-600">
          <span className="font-medium">Company:</span> {company.name}
        </p>
        <p className="text-gray-500 italic">"{company.catchPhrase}"</p>
      </div>
      
      <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
        <span>User ID: {id}</span>
        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
          {company.bs}
        </span>
      </div>
    </div>
  );
};

export default UserCard;
