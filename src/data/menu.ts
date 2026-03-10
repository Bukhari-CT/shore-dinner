export type MenuItem = {
    name: string;
    description?: string;
    price: string;
};

export type MenuSection = {
    title: string;
    items: MenuItem[];
    note?: string;
};

export type MenuCategory = {
    category: string;
    sections: MenuSection[];
};

export const fullMenu: MenuCategory[] = [
    {
        category: "Breakfast",
        sections: [
            {
                title: "Mains",
                items: [
                    { name: "Eggs & Toast", description: "Eggs served with toast", price: "$3.95" },
                    { name: "French Toast Platter", description: "Cinnamon bread French toast with choice of meat and two eggs", price: "$11.50" },
                    { name: "Belgian Waffle Platter", description: "Homemade Belgian waffle with choice of meat and two eggs", price: "$11.50" },
                    { name: "Pancake Platter", description: "Two eggs any style with choice of meat", price: "$10.95" },
                    { name: "Sausage Gravy over Biscuits", description: "Homemade gravy with eggs any style and potatoes", price: "$12.25" },
                    { name: "Cream Dried Beef", description: "Served over toast or biscuits with eggs and potatoes", price: "$12.25" },
                    { name: "Steak and Eggs", description: "Charbroiled ribeye served with eggs and potatoes", price: "$23.95" },
                    { name: "Country Fried Steak", description: "With chicken gravy, eggs any style, potatoes", price: "$12.95" },
                    { name: "Shore Mess", description: "Eggs, home fries, onions, peppers, meat and cheese", price: "$11.50" },
                    { name: "Eggs Benedict", description: "Poached eggs, Canadian bacon, hollandaise on English muffin with potatoes", price: "$11.50" },
                    { name: "Shore Breakfast", description: "Eggs any style with choice of meat and potatoes", price: "$11.25" },
                    { name: "Buttermilk Waffle / Pancake / French Toast", description: "Individual item", price: "$4.25" },
                ]
            },
            {
                title: "Breakfast Sandwiches",
                items: [
                    { name: "Meat, Egg & Cheese", description: "Choice of meat, egg, cheese on bagel, toast or muffin", price: "$5.95" },
                    { name: "Egg & Cheese", description: "Eggs and cheese on bagel, toast or muffin", price: "$4.95" },
                ]
            },
            {
                title: "Breakfast Omelets",
                items: [
                    { name: "Meat Lovers", description: "Ham, bacon, sausage with cheese", price: "$11.50" },
                    { name: "Western", description: "Ham, mushrooms, onions, peppers with cheese", price: "$11.50" },
                    { name: "Veggie Lovers", description: "Mushrooms, tomatoes, peppers, onions, spinach with cheese", price: "$11.50" },
                    { name: "Meat & Cheese", description: "Choice of meat with cheese", price: "$11.50" },
                ]
            },
            {
                title: "Breakfast Sides & Toppings",
                note: "Toppings ($1.50): Strawberries, Blueberries, Chocolate Chips, Banana & Whipped Cream",
                items: [
                    { name: "Cheese Grits", price: "$4.25" },
                    { name: "Oatmeal", price: "$3.00" },
                    { name: "Scrapple / Sausage / Shore Bacon / Bacon / Ham", price: "$3.75" },
                    { name: "Cinnamon Roll with Icing", price: "$3.75" },
                    { name: "Hash Browns / Home Fries", price: "$3.25" },
                    { name: "Bagel with Cream Cheese", price: "$3.25" },
                    { name: "Fruit", price: "$3.75" },
                ]
            }
        ]
    },
    {
        category: "Lunch & Handhelds",
        sections: [
            {
                title: "Sandwiches",
                items: [
                    { name: "Cheese Steak", description: "Grilled onions, American cheese, lettuce, tomato, mayo, oil, peppers", price: "$11.50" },
                    { name: "Ham BBQ", description: "Marinated ham with vinegar slaw on roll", price: "$11.25" },
                    { name: "Reuben", description: "Corned beef, Swiss, sauerkraut on rye", price: "$11.50" },
                    { name: "Grilled Cheese", description: "Thick bread with American, cheddar, Swiss, provolone", price: "$7.95" },
                    { name: "Ham or Turkey Italian Club", description: "Bacon, mayo, lettuce, tomato on bread", price: "$10.50" },
                    { name: "Chicken Cheese Steak", description: "Chicken, American cheese, lettuce, tomato, peppers", price: "$11.25" },
                    { name: "Pulled Pork", description: "BBQ pork on homemade roll", price: "$11.25" },
                    { name: "Haddock", description: "Breaded haddock with lettuce and tomato", price: "$9.75 / $11.50" },
                    { name: "BLT", description: "Bacon, lettuce, tomato, mayo", price: "$8.25" },
                    { name: "Cuban", description: "Pork, ham, Swiss cheese, pickles, house sauce", price: "$11.25" },
                    { name: "Ham or Turkey Cosmo", description: "Ham/turkey with mayo, lettuce, tomato, onions, oil, peppers", price: "$11.25" },
                    { name: "Chicken Wrap", description: "Crispy or grilled chicken wrap with ranch", price: "$11.25" },
                ]
            },
            {
                title: "Hand Pressed Burgers",
                items: [
                    { name: "The Bulldog", description: "Angus burger with cheese", price: "$11.75" },
                    { name: "Shore Bacon Burger", description: "Bacon with house sauce", price: "$11.95" },
                    { name: "T-N-T Burger", description: "Pepperjack cheese, jalapenos, sriracha mayo", price: "$11.95" },
                    { name: "Mushroom Swiss Burger", description: "Swiss cheese and grilled mushrooms", price: "$11.95" },
                    { name: "Western Shore Burger", description: "Bacon, cheddar, onion rings, BBQ sauce", price: "$11.95" },
                    { name: "Patty Melt", description: "Swiss cheese, grilled onions on rye", price: "$11.95" },
                    { name: "Blue Cheese Burger", description: "With blue cheese dressing", price: "$11.95" },
                    { name: "Bacon Bulldog", description: "Bacon burger with choice of cheese", price: "$11.95" },
                ]
            },
            {
                title: "Fryer Baskets",
                items: [
                    { name: "Breaded Shrimp Basket", description: "Large shrimp with fries", price: "$13.95" },
                    { name: "Chicken Tenders", description: "5 tenders with fries", price: "$10.95" },
                    { name: "Fish and Chips", description: "Beer battered cod with fries", price: "$14.95" },
                ]
            }
        ]
    },
    {
        category: "Soups & Salads",
        sections: [
            {
                title: "Salads",
                note: "Dressings: Creamy Italian, Thousand Island, Ranch, French, Balsamic, Sweet & Sour, Bleu Cheese, Honey Mustard, Caesar, Lemon, Hot Bacon",
                items: [
                    { name: "Breaded/Grilled Buffalo Chicken Salad", description: "With onion rings and sweet potato fries", price: "$13.50" },
                    { name: "Grilled Chicken Spinach Salad", description: "Hot bacon dressing with boiled eggs", price: "$13.50" },
                    { name: "Chef Salad", description: "Turkey, ham, cheeses, veggies, eggs", price: "$11.25 / $13.50" },
                    { name: "House Salad", description: "Lettuce, tomatoes, onions, cheese, cucumber, croutons", price: "$3.50 / $4.95" },
                    { name: "Charbroiled Steak Salad", description: "Steak with greens, onion rings, sweet potato fries", price: "$16.50" },
                    { name: "Chicken Caesar Salad", description: "Grilled chicken with parmesan", price: "$13.50" },
                ]
            },
            {
                title: "Soups",
                items: [
                    { name: "Chili with Beans", description: "Cup / Bowl", price: "$4.25 / $5.50" },
                    { name: "Soup of the Day", description: "Cup / Bowl", price: "$4.25 / $5.50" },
                ]
            }
        ]
    },
    {
        category: "Dinner & Healthy",
        sections: [
            {
                title: "Dinner Plates",
                items: [
                    { name: "Meatloaf", description: "With mashed potatoes and beef gravy", price: "$15.95" },
                    { name: "Chicken and Waffles", description: "Chicken with waffle, mashed potatoes, gravy, corn", price: "$15.95" },
                    { name: "Open Face Roast Beef", description: "Roast beef sandwich with mashed potatoes and gravy", price: "$15.95" },
                    { name: "Black Diamond Steak", description: "8oz marinated sirloin with mashed potatoes", price: "$18.95" },
                    { name: "Liver and Onions", description: "With bacon and gravy over mashed potatoes", price: "$15.95" },
                    { name: "Charbroiled Ribeye Steak", description: "With mashed potatoes or fries", price: "$20.99" },
                    { name: "Beef Tips", description: "On mashed potatoes with gravy", price: "$17.95" },
                    { name: "Breaded Haddock", description: "With homemade mac & cheese", price: "$15.95" },
                    { name: "Chicken Parmesan", description: "Breaded chicken with pasta and marinara", price: "$15.95" },
                    { name: "Hamburger Steak", description: "With onions, mushrooms, mashed potatoes, gravy", price: "$14.95" },
                ]
            },
            {
                title: "Healthy Options",
                items: [
                    { name: "Fruit & Nuts Grilled Chicken Salad", description: "Apples, cranberries, nuts, feta", price: "$13.95" },
                    { name: "Grilled Chicken Salad", description: "Greens with cucumber, tomato, feta", price: "$13.95" },
                    { name: "Grilled Steak Salad", description: "Steak salad with feta and balsamic", price: "$15.95" },
                    { name: "Spaghetti Squash", description: "Mushrooms, onions, grilled chicken, marinara", price: "$15.95" },
                    { name: "Grilled Chicken Breast", description: "Balsamic glaze with roasted potatoes", price: "$15.95" },
                    { name: "Grilled Salmon (8oz)", description: "With roasted red potatoes", price: "$15.95" },
                ]
            }
        ]
    },
    {
        category: "Starters & Sides",
        sections: [
            {
                title: "Starters",
                items: [
                    { name: "Buffalo Chicken Dip", description: "Served with tortilla chips", price: "$9.50" },
                    { name: "Quesadilla", description: "Chicken, cheese, lettuce, tomato, sour cream, salsa", price: "$9.95" },
                    { name: "Mozzarella Sticks", description: "Served with marinara", price: "$8.95" },
                    { name: "Soft Pretzel Logs", description: "3 pretzels with beer cheese", price: "$9.95" },
                    { name: "Onion Rings", description: "Breaded onions with spicy sauce", price: "$6.50" },
                    { name: "Garlic Bread with Hot Peppers", description: "With marinara", price: "$6.95" },
                    { name: "Breaded Cauliflower", description: "Plain or buffalo with ranch", price: "$7.95" },
                    { name: "Jalapeno Cheddar Bites", price: "$7.95" },
                    { name: "Wings", description: "Half Dozen / Dozen", price: "$6.00 / $12.00" },
                    { name: "Pickle Chips", price: "$6.95" },
                    { name: "Shore Fries", description: "Fries with bacon and cheddar", price: "$8.95" },
                ]
            },
            {
                title: "Sides",
                items: [
                    { name: "French Fries", price: "$3.50" },
                    { name: "Macaroni & Cheese", price: "$3.50" },
                    { name: "Cole Slaw", price: "$3.50" },
                    { name: "Mashed Potatoes with Gravy", price: "$3.50" },
                    { name: "Onion Rings", price: "$3.50" },
                    { name: "Cottage Cheese", price: "$3.50" },
                    { name: "Fruit Salad", price: "$3.50" },
                    { name: "Pickled Eggs & Beets", price: "$3.50" },
                    { name: "Garlic Bread", price: "$3.50" },
                ]
            }
        ]
    },
    {
        category: "Beverages",
        sections: [
            {
                title: "Drinks",
                items: [
                    { name: "Coffee / Decaf", price: "$2.35" },
                    { name: "Milk or Chocolate Milk", price: "$3.00" },
                    { name: "Hot Tea", price: "$1.75" },
                    { name: "Hot Chocolate", price: "$2.65" },
                    { name: "Juice", description: "Orange, Tomato, Apple, Cranberry", price: "$3.25" },
                    { name: "Soda", description: "Pepsi, Diet Pepsi, Sprite, Mountain Dew, Root Beer, Dr Pepper", price: "$3.35" },
                    { name: "Tea", description: "Sweet / Unsweetened / Raspberry", price: "$3.35" },
                    { name: "Lemonade", price: "$3.35" },
                ]
            }
        ]
    },
    {
        category: "Kids Menu",
        sections: [
            {
                title: "Kids Lunch & Dinner",
                note: "Kids under 12 – includes drink and applesauce",
                items: [
                    { name: "Cheeseburger Sliders", description: "With mac & cheese or fries", price: "$8.95" },
                    { name: "Chicken Strips", description: "With mac & cheese or fries", price: "$8.95" },
                    { name: "Grilled Cheese", description: "With mac & cheese or fries", price: "$6.95" },
                    { name: "Dinosaur Chicken Nuggets", description: "With mac & cheese or fries", price: "$8.95" },
                    { name: "Cheese Steak / Chicken Cheese Steak", description: "With fries or mac & cheese", price: "$8.95" },
                    { name: "Kids Pizza", description: "Personal pizza with fries or mac & cheese", price: "$6.95" },
                    { name: "Hot Dog", description: "With fries or mac & cheese", price: "$5.95" },
                    { name: "Pasta", description: "Fettuccine with marinara or Alfredo", price: "$8.95" },
                ]
            },
            {
                title: "Kids Breakfast",
                items: [
                    { name: "Kids Stack", description: "Two pancakes with meat", price: "$5.95" },
                    { name: "French Toast", description: "Cinnamon bread with eggs and meat", price: "$5.95" },
                    { name: "Belgian Waffle", description: "Half waffle with eggs and meat", price: "$6.95" },
                    { name: "Two Eggs Any Style", description: "With meat and toast", price: "$5.25" },
                ]
            }
        ]
    }
];
