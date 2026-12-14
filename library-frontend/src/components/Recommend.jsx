import { useQuery } from "@apollo/client/react";
import { ALL_BOOKS, GET_USER } from "../queries";

const Recommend = (props) => {
  const currentUser = useQuery(GET_USER);
  const filteredResult = useQuery(ALL_BOOKS, {
    variables: { genre: currentUser.data?.me.favoriteGenre },
  });

  if (!props.show) {
    return null;
  }

  const books = filteredResult.data.allBooks;

  if (filteredResult.loading || currentUser.loading) {
    return <div>loading...</div>;
  }

  return (
    <div>
      <h2>recommendations</h2>
      <p>
        books in your favorite genre{" "}
        <strong>{currentUser.data?.me.favoriteGenre}</strong>
      </p>
      <table>
        <tbody>
          <tr>
            <th></th>
            <th>author</th>
            <th>published</th>
          </tr>
          {books.map((a) => (
            <tr key={a.id}>
              <td>{a.title}</td>
              <td>{a.author.name}</td>
              <td>{a.published}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Recommend;
