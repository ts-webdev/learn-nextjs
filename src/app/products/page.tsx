import Link from "next/link";

const page = () => {
  const productData = [
    {
      id: 1,
      title: "Product-1",
    },
    {
      id: 2,
      title: "Product-2",
    },
    {
      id: 3,
      title: "Product-3",
    },
    {
      id: 4,
      title: "Product-4",
    },
    {
      id: 5,
      title: "Product-5",
    },
  ];

  return (
    <div>
      <h1>All Products :</h1>

      <div className="grid grid-cols-3 gap-5 mt-5">
        {productData.map((product) => (
          <Link href={`/products/${product.id}`} key={product.id}>
            <div className="border p-5" >
              {product.title}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default page;
