const sellers = [
  {
    id: 1,
    fullName: "Tech World",
    email: "techworld@seller.com",
    password: "seller123",
    product: [{
      id: 101,
      productName: "iPhone 15 Pro",
      type: "Mobile",
      price: 79999,
      description: "Latest Apple phone with A17 chip",
      date: "2026-05-17",
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
    }],
  },

  {
    id: 2,
    fullName: "Fashion Hub",
    email: "fashionhub@seller.com",
    password: "seller123",
    product: [{
      id: 102,
      productName: "Nike Air Max",
      type: "Shoes",
      price: 4999,
      description: "Comfortable running shoes",
      date: "2026-05-16",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
    }],
  },

  {
    id: 3,
    fullName: "Fresh Mart",
    email: "freshmart@seller.com",
    password: "seller123",
    product: [{
      id: 103,
      productName: "Fresh Apples",
      type: "Grocery",
      price: 299,
      description: "Organic farm fresh apples",
      date: "2026-05-15",
      image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce"
    }],
  },

  {
    id: 4,
    fullName: "Home Needs",
    email: "homeneeds@seller.com",
    password: "seller123",
    product: [{
      id: 104,
      productName: "Vacuum Cleaner",
      type: "Home Appliance",
      price: 8999,
      description: "Powerful cleaning machine",
      date: "2026-05-14",
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952"
    }],
  },

  {
    id: 5,
    fullName: "Gadget Zone",
    email: "gadgetzone@seller.com",
    password: "seller123",
    product:[ {
      id: 105,
      productName: "Bluetooth Speaker",
      type: "Electronics",
      price: 1999,
      description: "High bass portable speaker",
      date: "2026-05-13",
      image: "https://images.unsplash.com/photo-1589003077984-894e133dabab"
    }],
  },

  {
    id: 6,
    fullName: "Book Store",
    email: "bookstore@seller.com",
    password: "seller123",
    product: [{
      id: 106,
      productName: "React JS Book",
      type: "Books",
      price: 599,
      description: "Learn React from scratch",
      date: "2026-05-12",
      image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f"
    }],
  },

  {
    id: 7,
    fullName: "Mobile Hub",
    email: "mobilehub@seller.com",
    password: "seller123",
    product: [{
      id: 107,
      productName: "Samsung S24",
      type: "Mobile",
      price: 69999,
      description: "Flagship Android phone",
      date: "2026-05-11",
      image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97"
    }],
  },

  {
    id: 8,
    fullName: "Sports Arena",
    email: "sportsarena@seller.com",
    password: "seller123",
    product: [{
      id: 108,
      productName: "Cricket Bat",
      type: "Sports",
      price: 1499,
      description: "Professional wooden bat",
      date: "2026-05-10",
      image: "https://images.unsplash.com/photo-1593766788306-28561086694e"
    }],
  },

  {
    id: 9,
    fullName: "Kitchen King",
    email: "kitchenking@seller.com",
    password: "seller123",
    product:[ {
      id: 109,
      productName: "Non-stick Pan",
      type: "Kitchen",
      price: 799,
      description: "Durable cooking pan",
      date: "2026-05-09",
      image: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxISEBUQEBISEA8QEA8OFRAQEBUPEBAPFREWFhUVFRYYHSggGBolGxUVITEhJikrLi8uFx8zODMsNygtLysBCgoKDQ0NFQ8PFSsZFR03KysrKy0rLSsrKy0rKysrLSsrKys3LS0tKysrKysrKy0rLS0rNy0rNy0tKys3Ky0tK//AABEIAOEA4QMBIgACEQEDEQH/xAAcAAEAAQUBAQAAAAAAAAAAAAAABAIDBQYHAQj/xABEEAACAgEBBAYHBAYHCQAAAAAAAQIDBBEFEiFRBgcTMUFhIjJScYGRoSNTkrEVM0JicqIUQ0SCwdHSCCRzk7KzwuLx/8QAFwEBAQEBAAAAAAAAAAAAAAAAAAECA//EABcRAQEBAQAAAAAAAAAAAAAAAAABEQL/2gAMAwEAAhEDEQA/AO4gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAtZGRCC3rJRhH2pyUV82avtnrH2bjPSd6nNcdypb7+fBfUDbQaXsDrHxsqxRUZVwk91WTa0U/BTX7PvN0AAAAAAABHz86qit23WQqrim3OclGKS82BIByXpP12UVtwwankSXDtZ611fDxl8tPM5jtvrE2nlaqeTOuD/q8f7GPzXpfUuD6czdq0UrW66qpL7yyMPzZgMnrI2TDvzqZafdt2/8AQmfLk9ZPek3OXtSblL5vieqpjEfSUut7ZC/tE37sW/8A0HsOtzY7/tM178XI/wBB83diHQxivqPF6w9lWPSOdjpvwnPsn/OkbBiZ1Vq1qsrsXOucZr6M+OZVM9onOt71cpVy9quThL5x4jB9mg+XNjdZe1MbRRyZXQX9XkxV8fxPSf8AMdH6Odd9E9IZ9Msd/e063VfGOm+vgmMHXARNl7Uoya1bjW131PunXNTWvJ6dz8iWQAAAAKZzUU5SajFLVtvRJc2wKgahtnp9j1axx08qzu1g92pPzn4/BM550r6b3z0jO3dUlxoq9CKX72nGXxZcHU9s9L8TH1Tn2li/q6tJtPzfcvi9TRNtdZN09VU448ea0nZp/E+C+COeQlfc0knCMnouDcpPlGK4yfuNu2F1Z5V2krIrHg+O/k+lY/4aV3f3mmEYbI2y7HvzlO1+3OTl/NJmW2FsDLyftqMSmUZpJX5FVU4tLuce0Wr98UzfNmdWOFW1K7tMqa0f2st2vX+COmq8nqjdYRSSSSSSSSS0SS7kkNHKsTq1zHrv241Ck3JqmDlxff6O7FHS9k4kqqK6rLHdOuCg7ZLdc9PHQlgigAAAGC6Z9I4YGJPJnxcVpCHjOx8IxXx0/PwAg9O+nFGzatZ/aZE0+zoi/Sk+b5RXP/4fOnSnpXlbQs38mxuOusaY6xqrXhpHxfm+JD21tS3KvnkXyc7bHq34JeEY8orkQ662yopSK4xJUcUtThoXAiirUtbzPHIC47CntSjRnvZvkwLinqV7pZVT5Mv1RYHjoLE6GjJ11Fx0FxNQ9ibbycO3tsW2dNnDXdfozXKcXwkvejvHV71q05rjjZajj5j0jFp6UXy5Qb9WX7r+DfccHycTxRCUOOnmly4ksV9nEXaW0K8ep3XS3K46ayab4tpLguPe0cu6sesST3sDOn2t1UZdjfH0pZEYrV1vXTemkm0+9pc1x3fbMY5uPKueldE0pdpvLXg9Yy5Ljpw4mVYnanWHBJrGqcn95d6Mfwri/mjm/SPpZZfL/eLZzinqq48K4vw9BcH73qyBtnfjJ0xsg41+jK1T+z72lo/HuMh0T6FW5bUq4N1vi8q+LjTpzrj32/Dh5oqMfPaFtqUKIuClpHtGvSbfcoLn835G29F+q22zSzKbpi+L3kpXy/uvhD3y1f7p0bo30Ux8NJwXaXaaO+xJz81Fd0I+S+OpnhqsXsbo/jYq+wrUZaaOyXpWy98nx08lw8jKAEAAAAAAAAA4N1/bXc8qrET9CqvtpLwc56xj8kpfiO8nzZ10Rf6Xtb8a6Wv4d1r80ywaNCGr0M3h4GiIGzK9Zo22ingajLFSxiNfhJcZtRXmZDOzN30Yd/PkYidUpvV6t8yoszdS7oufv9FFvt+UIr4a/mTYbPL8dngYrtp+X4V/kerJmuX4V/kZf+gIPZ65AY2GbLxUX8NCVTlwfrR093Erls8sywmgMnjUQn6jWvLuZJ/oD8UYGMXFme2Tttx0jat+Hdr+0gI2RhNGCzsbR6nSbsWFkN+DTTXejUtrY2mqA1vD342QdTatjOMoOPrKxNOLXmmk/gfUXQDPqysGnJjBRm1JTjp+rvUmrIx17lva6eTR8vJuMtYtqS7mu9Hb/wDZ6yW8XKqbbUMiFi18N+tJ/wDbM2NR0Cvotgxs7VYtHaa7286ovSXNJ8E/cZgAyoAAAAAAAAAAAAAHDuvbZX28MmK9WMK56exLedcn/ejavlzO4mkdauDrirKcHZXRvQyK1608KxrtHH96Eo12J+G4+Yg+fdkeubLlWaRUV3swmds9410eKnVLSyu6Pq21N8JL8mvBpoy8uM/kdIxUWOJr3l6OOkTNzgU6FFhVlaiVtHmgFO6eOJUAKHEolWXtBoBEnjJkazE07jKaHjiB7sTOdT0fqS4Nf4lfSGvTj4Pj70WHWW9rZDdcY+OjXyZBrVseLO5dQWA4YV1zWnb5GkX7UK4Ja/ic18DkmzdkTvtjTX6833v1YRXGU5PwjFJtvkj6X6MbNhjYlVNaahCEUtVpJrTvkub4yfnJmemoygAMqAAAAAAAAAAAAABRdXGcXCaUoSi4yi1qpRa0afloeuRRKwDgHSTYr2dkSwsiErdnXSlbjz19OtPv7OT7rI8E0+Ekk338I1uzZQjGyMldQ9Iq6C4a+CnHvhLTwfw17zt3SbZNGbjyx8iOsH6UZLhOqxd04Pwkvqm09U2cL2pjZWycjcnLWuesYXRWtORD2Zxeq15wlr8VxNSpYkJcC1Iv4+0se5cV/R7H4xTnQ35x4yh8N73Iu34E0t+KVkPvKmrIfFx9X3PRm2UBnh6ylgGeAagepnpSioD09PEX8fGnY92uEpy5Qi5Ne/TuAjyRapwJ32qFcd5xi5N8FGK8ZSk+EYpeLM1HZsIccixa/c0ONlj8pT9SH8z8iTh1TypLGojGijeUpqOu6l7dsnxsly1+CSINg6vdiQlY41+nVW4u/I00V809Y0168VUmk3rxlpx0WiOq6mC2JTVj0xpqWkIrv8ZSffKXNsysLjFrUSQW4zK0yK9AAAAAAAAAAAAAR5yIl1pKnEiXVgY3KydDWNvuF1cqroKyuXfGX0a8U14NcUbLl47Nf2hhNgcg2zsOzHk5UN21cXuv9ZBcv3l5rj5ETA23KEtVKUJLhqm4yXy4nQdp7Nk/A0/auw23ru8ea4MsqYm1dIXP9bGu7zsglP4zhuzfzJCzMaXfVOH/AA7k18pxb+pp88Oyt+LRVDKa79V7zUsTG36Yz7rLo++mEvysQ7HH+/l8cf8A9zVY53n9StZjKjaexx/v7H7sdf42Fe9ix8b7P+XSv/I1T+mPn9Sl569r5cfyA2z9KUx/V49fvtlK5/LVQfxiWcnbls1uym9z7uKVdf4IpR+hqrzZP1IN+b4IvU411nra6cktETYuM3Tkb7010XkbjsTLUIqMFurv82+bfizU9mbKlw4G27N2c1pwM26uNqwc1szeNkamBwMNozmLQyKyVVhJjIjVQJMEBcRUUpFQAAAAAAAAAAAUOJRKsvACDZjakO7Z6fgZnQ8cANWyNjJ+Bisro2n4G+OoodCA5fk9EE/D6GLyOhKf7P0OwvFXIoeFHkBxK3oGvZ+hYfQFez9DuLwI8jz9Hx5AcRj0CXs/Qk09BV7P0Oy/o+PIqWBHkBynH6FJfs/QyuL0TS8PodEWGuRWsZAafjdHkvAymPslLwM+qUVKsDHU4SRKhRoSVE90AtxgVpFQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/2Q=="
    }],
  },

  {
    id: 10,
    fullName: "Style Point",
    email: "stylepoint@seller.com",
    password: "seller123",
    product:[ {
      id: 110,
      productName: "Sunglasses",
      type: "Fashion",
      price: 999,
      description: "UV protected stylish glasses",
      date: "2026-05-08",
      image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083"
    }],
  }
];
const users = [
  {
    id: 1,
    fullName: "Rahul Sharma",
    email: "rahul@gmail.com",
    password: "12345",
  },

  {
    id: 2,
    fullName: "Priya Verma",
    email: "priya@gmail.com",
    password: "12345",
  },

  {
    id: 3,
    fullName: "Arjun Reddy",
    email: "arjun@gmail.com",
    password: "12345",
  },
];


export const setlocalstorage=()=>{
localStorage.setItem('sellers',JSON.stringify(sellers))
localStorage.setItem('users',JSON.stringify(users))
}
export const getlocalstorage=()=>{
   const sellers=JSON.parse(localStorage.getItem('sellers'))
   const users=JSON.parse(localStorage.getItem('users'))
   return {sellers,users}
}