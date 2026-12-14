import { useQuery } from "@apollo/client/react";
import { ALL_BOOKS, GET_USER } from "../queries";

const Recommend = (props) => {
  const currentUser = useQuery(GET_USER, { skip: !props.show });
  const favoriteGenre = currentUser.data?.me?.favoriteGenre;

  const filteredResult = useQuery(ALL_BOOKS, {
    variables: { genre: favoriteGenre },
    skip: !props.show || !favoriteGenre,
  });

  if (!props.show) {
    return null;
  }

  if (filteredResult.loading || currentUser.loading) {
    return <div>loading...</div>;
  }

  const books = filteredResult.data?.allBooks ?? [];

  return (
    <div>
      <h2>recommendations</h2>
      <p>
        books in your favorite genre <strong>{favoriteGenre}</strong>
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
