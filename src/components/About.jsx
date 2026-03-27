import { useEffect, useState } from "react";
import axios from "axios";

const api = "http://37.27.29.18:8001/api/categories";

const About = () => {
  const [data, setData] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editValue, setEditValue] = useState("");

 
  async function getData() {
    try {
      const res = await axios.get(api);

      if (Array.isArray(res.data)) {
        setData(res.data);
      } else if (Array.isArray(res.data.data)) {
        setData(res.data.data);
      } else {
        setData([]);
      }
    } catch (error) {
      console.error(error);
    }
  }

  async function addData(obj) {
    try {
      await axios.post(api, obj);
      getData();
    } catch (error) {
      console.log(error.response?.data);
    }
  }

  
 async function deleteData(id) {
  try {
    await axios.delete(`${api}?id=${id}`);
    getData();
  } catch (error) {
    console.log(error.response?.data);
  }
}

  
  async function updateData(id, obj) {
    try {
      await axios.put(api, {
        id: id,
        name: obj.name,
      });

      setEditId(null);
      setEditValue("");
      getData();
    } catch (error) {
      console.log(error.response?.data);
    }
  }

  
  const handleSubmit = (e) => {
    e.preventDefault();

    addData({
      name: e.target.name.value,
    });

    e.target.reset();
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div className="bg-black min-h-screen text-white p-10">

    
      <form onSubmit={handleSubmit} className="flex gap-3 mb-8">
        <input
          name="name"
          placeholder="Enter category..."
          className="bg-[#1a1a1a] px-4 py-2 rounded outline-none"
        />
        <button className="bg-blue-600 px-5 py-2 rounded hover:bg-blue-500">
          Add
        </button>
      </form>

   
      <div className="flex flex-col gap-4">
        {data.map((item) => (
          <div
            key={item.id}
            className="bg-[#111] p-4 rounded-xl flex justify-between items-center"
          >

            {editId === item.id ? (
              <div className="flex gap-3 w-full">
                <input
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  className="bg-[#1a1a1a] px-3 py-2 rounded w-full"
                />

                <button
                  onClick={() =>
                    updateData(item.id, { name: editValue })
                  }
                  className="bg-green-600 px-4 py-2 rounded hover:bg-green-500"
                >
                  Save
                </button>
              </div>
            ) : (
              <>
                <span className="text-lg">{item.name}</span>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setEditId(item.id);
                      setEditValue(item.name);
                    }}
                    className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-500"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteData(item.id)}
                    className="bg-red-600 px-4 py-2 rounded hover:bg-red-500"
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;