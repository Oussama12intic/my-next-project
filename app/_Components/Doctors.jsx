import Image from "next/image";
import Link from "next/link";
export default function Doctors({ DoctorsList , title = 'Popular' }) {
  return (
    <div className="flex flex-col items-center justify-center py-10 px-4 bg-white">
      <h1 className="text-lime-600 font-bold text-4xl mb-10">
        <span className="text-black">{title}</span> Doctors
      </h1>

      <div className="flex flex-wrap justify-center gap-10">
        {DoctorsList.map((doc, index) => (
          <div
            key={index}
            className="flex flex-col items-center w-64 p-6 bg-white rounded-2xl shadow-md hover:scale-105 transition-transform ease-in-out"
          >
            {doc?.img?.[0]?.url && (
              <Image
                src={`http://localhost:1337${doc.img[0].url}`}
                width={220}
                height={220}
                alt="doctor"
                className="rounded-2xl object-cover border-2 border-lime-500 shadow-sm"
              />
            )}

            <div className="mt-4 text-sm w-full space-y-1">
              <p className="text-black font-bold text-center">{doc.name}</p>

              {doc.cartegory?.Name && (
                <p className="text-center">
                  <span className="inline-block bg-lime-500 text-white text-xs font-medium px-3 py-1 rounded-full">
                    {doc.cartegory.Name}
                  </span>
                </p>
              )}

              <p>
                <span className="font-semibold text-lime-600">Phone:</span>{" "}
                <span className="text-black">0{doc.number}</span>
              </p>
              <p>
                <span className="font-semibold text-lime-600">Address:</span>{" "}
                <span className="text-black">{doc.address}</span>
              </p>
              <p>
                <span className="font-semibold text-lime-600">Experience:</span>{" "}
                <span className="text-black">{doc.years} years</span>
              </p>
              <p>
                <span className="font-semibold text-lime-600">About:</span>{" "}
                <span className="text-black italic">{doc.About}</span>
              </p>
            </div>
            <Link href={`/Details/${doc.documentId}`}>
            <button className="mt-4 bg-lime-500 text-white text-sm px-5 py-2 rounded-full cursor-pointer shadow hover:bg-lime-600 transition-all ease-in-out">
              Book Now
            </button>
            </Link>
            
          </div>
        ))}
      </div>
    </div>
  );
}






