const AppDescription = ({ app }) => {
  return (
    <div className="space-y-5 my-5">
      <h3 className="text-2xl font-semibold">Description</h3>
      <p className="text-gray-600">{app.description}</p>
    </div>
  );
};

export default AppDescription;
