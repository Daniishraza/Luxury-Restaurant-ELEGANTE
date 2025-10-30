import React from 'react';
import './Menu.css';

const Menu = () => {
  const menuItems = [
    {
      name: 'Hyderabadi Biryani',
      description: 'Fragrant basmati rice layered with tender marinated lamb and aromatic spices',
      price: '₹550',
      image: 'https://theforkedspoon.com/wp-content/uploads/2020/06/biryani-14-1024x1536.jpg'
    },
    {
      name: 'Dal Makhani',
      description: 'Creamy black lentils slow-cooked overnight with rich butter and spices',
      price: '₹450',
      image: 'https://herbsngarlic.com/wp-content/uploads/2020/02/1.jpg'
    },
    {
      name: 'Tandoori Platter',
      description: 'Assortment of marinated meats and vegetables cooked in clay oven',
      price: '₹850',
      image: 'https://img.freepik.com/premium-photo/sizzling-platter-tandoori-grilled-meats-including-chicken-lamb-shrimp-marinated-flavorful-spices-cooked-traditional-clay-oven_1229213-38958.jpg'
    },
    {
      name: 'Paneer Butter Masala',
      description: 'Fresh cottage cheese cubes in rich tomato-butter gravy',
      price: '₹395',
      image: 'https://www.cubesnjuliennes.com/wp-content/uploads/2019/03/Easy-Butter-Paneer-Masala-Recipe.jpg'
    },
    {
      name: 'Kerala Fish Moilee',
      description: 'Coconut milk based fish curry with turmeric and green chilies',
      price: '₹595',
      image: 'https://i.pinimg.com/originals/5a/27/3e/5a273e4873f82537a4a41f659497195d.jpg'
    },
    {
      name: 'Malai Kofta',
      description: 'Soft cheese dumplings in creamy cashew sauce',
      price: '₹425',
      image: 'https://kitchenofdebjani.com/wp-content/uploads/2020/12/Paneer-Kofta-Recipe-Debjanir-Rannaghar.jpg'
    },
    {
      name: 'Paan Ice Cream',
      description: 'Unique dessert combining traditional paan flavors with creamy ice cream',
      price: '₹250',
      image: 'https://i.pinimg.com/originals/ed/9b/fc/ed9bfc4c96d4561b0662f8f5594b39d5.jpg'
    },
  ];

  const indianSections = [
    {
      state: 'Bihar',
      dishes: [
        {
          name: 'Litti Chokha',
          description: 'Roasted wheat balls served with spicy mashed vegetables and ghee',
          price: '₹250',
          image: 'https://as1.ftcdn.net/jpg/04/29/20/34/1000_F_429203496_5svpQQPJOx3YwPc6aH3sBysTfO1Js1dn.jpg'
        },
        {
          name: 'Sattu Paratha',
          description: 'Flatbread stuffed with roasted gram (sattu) and aromatic spices',
          price: '₹180',
          image: 'https://tse1.mm.bing.net/th/id/OIP.pqvcPO5JJZYnTl1B9jOlVAHaE7?rs=1&pid=ImgDetMain&o=7&rm=3'
        }
      ]
    },
    {
      state: 'Uttar Pradesh',
      dishes: [
        {
          name: 'Galouti Kebab',
          description: 'Melt-in-the-mouth minced meat kebab, a Lucknowi specialty',
          price: '₹420',
          image: 'https://tse3.mm.bing.net/th/id/OIP.122V-e7Ffba4SOHDybXimAHaE7?rs=1&pid=ImgDetMain&o=7&rm=3'
        },
        {
          name: 'Bedmi Puri & Aloo Sabzi',
          description: 'Fluffy puris served with spiced potato curry — a popular breakfast from UP',
          price: '₹160',
          image: 'https://www.chefkunalkapur.com/wp-content/uploads/2022/03/poori-bhaji-scaled.jpg?v=1646451148'
        }
      ]
    },
    {
      state: 'Delhi',
      dishes: [
        {
          name: 'Chole Bhature',
          description: 'Spicy chickpea curry with deep-fried bread — Delhi street-food classic',
          price: '₹220',
          image: 'https://as2.ftcdn.net/v2/jpg/07/97/79/77/1000_F_797797762_jJjs2hWQuhLxmDwOFTCDlK9Gw3kprU4d.jpg'
        },
        {
          name: 'Butter Chicken',
          description: 'Creamy tomato-based chicken curry — rich and aromatic',
          price: '₹480',
          image: 'https://tse4.mm.bing.net/th/id/OIP.Zvr0TeuTqqSL6Q1ZRLDjsAHaHa?rs=1&pid=ImgDetMain&o=7&rm=3'
        }
      ]
    },
    {
      state: 'Jammu & Kashmir',
      dishes: [
        {
          name: 'Rogan Josh',
          description: 'Slow-cooked lamb in a fragrant Kashmiri red curry',
          price: '₹520',
          image: 'https://tse2.mm.bing.net/th/id/OIP.ggNEransMfiJwF4byrttvQHaLH?rs=1&pid=ImgDetMain&o=7&rm=3'
        },
        {
          name: 'Kashmiri Pulao',
          description: 'Aromatic rice with dry fruits and mild spices — festive and delicate',
          price: '₹320',
          image: 'https://img.freepik.com/premium-photo/kashmiri-pulao-made-basmati-rice-cooked-with-spices-flavored-with-saffron-dry-fruits_466689-1112.jpg?w=2000'
        }
      ]
    }
  ];

  return (
    <section className="menu" id="menu">
      <div className="menu-header">
        <h2>Signature Dishes</h2>
        <div className="divider"></div>
        <p>Curated by our Michelin-starred chefs</p>
      </div>
      <div className="menu-grid">
        {menuItems.map((item, index) => (
          <div className="menu-card" key={index}>
            <div className="menu-image">
              <img
                src={item.image}
                alt={item.name}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'><rect width='100%' height='100%' fill='%23f3f3f3'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%23999' font-size='24'>Image not available</text></svg>";
                }}
              />
              <div className="menu-overlay">
                <button>Order Now</button>
              </div>
            </div>
            <div className="menu-info">
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <span className="price">{item.price}</span>
            </div>
          </div>
        ))}
      </div>
      
      <div className="menu-header" style={{ marginTop: '4rem' }}>
        <h2>Indian Regional Favorites</h2>
        <div className="divider"></div>
        <p>Famous dishes from across India — taste the diversity</p>
      </div>

      {indianSections.map((section, sIndex) => (
        <div key={sIndex} style={{ maxWidth: '1400px', margin: '2rem auto' }}>
          <h3 style={{ margin: '1rem 0', color: '#333' }}>{section.state}</h3>
          <div className="menu-grid">
            {section.dishes.map((item, index) => (
              <div className="menu-card" key={index}>
                <div className="menu-image">
                  <img
                    src={item.image}
                    alt={item.name}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'><rect width='100%' height='100%' fill='%23f3f3f3'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%23999' font-size='24'>Image not available</text></svg>";
                    }}
                  />
                  <div className="menu-overlay">
                    <button>Order Now</button>
                  </div>
                </div>
                <div className="menu-info">
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <span className="price">{item.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
};

export default Menu;
