import Hello from "@/components/Hello";

const Home = async () => {
  const response  = await fetch('https://jsonplaceholder.typicode.com/albums');
  if(!response.ok) throw new Error("Failed to fetch new data");

  const albums = await response.json();
  console.log(albums);
  
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols bg-blue-200 h-screen ">
      {albums.map((album: {id:number, title:string}) =>{
        <div
        key={album.id}
        className="bg-white shadow-md rounded-lg p-4 transition ">
          <h3 className="text-lg font-bold mb-2 ">{album.title}</h3>
          <p className="text-gray-600">Album ID: {album.id} </p>
        </div>
      })}
      <Hello />
    </div>
  )
}

export default Home