import { useState } from "react";
import { useQuery } from "@apollo/client/react";
import { ALL_BOOKS } from "../queries";

const Books = ({ show }) => {
  const [filter, setFilter] = useState(null);
  const allBooksResult = useQuery(ALL_BOOKS);
  const filteredResult = useQuery(ALL_BOOKS, { variables: { genre: filter } });

  if (!show) {
    return null;
  }

  if (filteredResult.loading || allBooksResult.loading) {
    return <div>loading...</div>;
  }

  const selectGenre = async (genre) => {
    setFilter(genre);
    await filteredResult.refetch({ genre });
  };

  const books = filteredResult.data.allBooks;
  const genres = [
    ...new Set(allBooksResult.data.allBooks.flatMap((book) => book.genres)),
  ];

  return (
    <div>
      <h2>books</h2>
      {filter && <p>in genre {filter}</p>}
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
      <div>
        {genres.map((genre) => (
          <button key={genre} onClick={() => selectGenre(genre)}>
            {genre}
          </button>
        ))}
        <button onClick={() => selectGenre(null)}>all genres</button>
      </div>
    </div>
  );
};

export default Books;
