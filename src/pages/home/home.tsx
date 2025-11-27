import { Card } from "@/components/card/card";
import { useGetUserList } from "./service/query/useGetUserList";
import { CardLoading } from "@/components/card/card-loading";
import { BackDrop } from "@/components/back-droup/back-drop";
import { CreateUser } from "@/components/form/form";

export const Home = () => {
  const { data, isLoading, isError } = useGetUserList();

  if (isError) {
    return <h1 className="text-5xl">Users not found</h1>;
  }

  return (
    <div className="container">
      <CreateUser />
      {isLoading ? (
        <>
          <CardLoading />
          <BackDrop />
        </>
      ) : (
        <div>
          {data?.map((item) => (
            <Card key={item.id} {...item} />
          ))}
        </div>
      )}
    </div>
  );
};
