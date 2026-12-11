const Book = require("./models/book");
const Author = require("./models/author");

const resolvers = {
  Query: {
    bookCount: async () => Book.collection.countDocuments(),
    authorCount: async () => Author.collection.countDocuments(),
    allBooks: async (root, args) => {
      let filters = {};
      if (args.genre) {
        filters = { ...filters, genres: args.genre };
      }
      return Book.find(filters).populate("author", { name: 1 });
    },
    allAuthors: async () => {
      return Author.find({});
      /*authors.map((a) => ({
        ...a,
        bookCount: books.filter((b) => b.author === a.name).length,
      })),*/
    },
  },
  Mutation: {
    addBook: async (root, args) => {
      const book = new Book({ ...args });

      let author = await Author.findOne({ name: args.author });

      if (!author) {
        author = new Author({ name: args.author });
        author.save();
      }

      book.author = author;

      const savedBook = await book.save();
      return savedBook.populate("author", { name: 1 });
    },
    editAuthor: async (root, args) => {
      const author = await Author.findOne({ name: args.name });

      if (!author) {
        return null;
      }

      author.born = args.setBornTo;

      return author.save();
    },
  },
};

module.exports = resolvers;
