import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import categoryApi from '../../../services/categoryApi';
import productApi from '../../../services/productApi';

const CategoryTiles = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch categories from backend
        let categoriesData = [];
        try {
          const res = await categoryApi.getAll();
          categoriesData = Array.isArray(res) ? res : (res?.data || []);
        } catch (categoryError) {
          console.warn('Categories API not available, generating from products:', categoryError.message);
          
          // Fallback: Generate categories from products
          try {
            const productsRes = await productApi.getAll();
            const products = Array.isArray(productsRes) ? productsRes : (productsRes?.data || []);
            
            // Group products by category
            const categoryMap = {};
            products.forEach(product => {
              const category = product.category || 'misc';
              if (!categoryMap[category]) {
                categoryMap[category] = {
                  id: category,
                  name: category.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
                  description: `Quality ${category.replace(/-/g, ' ')} products`,
                  image: product.imageUrl || product.image || "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop",
                  link: `/product-collection-grid?category=${category}`,
                  productCount: 0
                };
              }
              categoryMap[category].productCount++;
            });
            
            categoriesData = Object.values(categoryMap);
          } catch (productError) {
            console.error('Failed to fetch products for category generation:', productError);
            setError('Failed to load categories');
            return;
          }
        }

        // Transform backend data to UI format
        const transformedCategories = categoriesData.map(category => ({
          id: category.id || category.name?.toLowerCase().replace(/\s+/g, '-'),
          name: category.name || category.categoryName,
          description: category.description || `Quality ${category.name} products`,
          image: category.image || category.imageUrl || "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop",
          link: `/product-collection-grid?category=${category.id || category.name?.toLowerCase().replace(/\s+/g, '-')}`,
          productCount: category.productCount ? `${category.productCount}+ Products` : "Products Available",
          featured: category.featured || false,
          badge: category.badge || null
        }));

        setCategories(transformedCategories);
      } catch (err) {
        console.error('Error fetching categories:', err);
        setError('Failed to load categories');
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  if (loading) {
    return (
      <section className="py-16 lg:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl lg:text-4xl text-foreground mb-4">
              Shop by Category
            </h2>
            <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
              Loading categories...
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 lg:gap-6">
            {[...Array(6)].map((_, index) => (
              <div key={index} className="bg-card border border-border rounded-xl overflow-hidden animate-pulse">
                <div className="aspect-square bg-muted"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-16 lg:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl lg:text-4xl text-foreground mb-4">
              Shop by Category
            </h2>
            <p className="font-body text-lg text-destructive max-w-2xl mx-auto">
              {error}
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 lg:py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl lg:text-4xl text-foreground mb-4">
            Shop by Category
          </h2>
          <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our carefully curated collection of natural and handmade food products
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 lg:gap-6">
          {categories?.map((category) => (
            <Link
              key={category?.id}
              to={category?.link}
              className="group relative bg-card border border-border rounded-xl overflow-hidden hover:shadow-warm-lg transition-all duration-300 hover:-translate-y-1"
            >
              {/* Category Image */}
              <div className="aspect-square overflow-hidden">
                <Image
                  src={category?.image}
                  alt={category?.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="font-heading font-semibold text-sm lg:text-base mb-1">
                  {category?.name}
                </h3>
                <p className="font-caption text-xs opacity-90 hidden lg:block">
                  {category?.productCount}
                </p>
              </div>

              {/* Badges */}
              {category?.badge && (
                <div className="absolute top-2 right-2">
                  <span className="bg-primary text-primary-foreground px-2 py-1 rounded-full text-xs font-caption font-medium">
                    {category?.badge}
                  </span>
                </div>
              )}

              {category?.seasonal && (
                <div className="absolute top-2 left-2">
                  <span className="bg-accent text-accent-foreground px-2 py-1 rounded-full text-xs font-caption font-medium">
                    Seasonal
                  </span>
                </div>
              )}

              {category?.featured && (
                <div className="absolute top-2 left-2">
                  <div className="bg-warning text-warning-foreground p-1 rounded-full">
                    <Icon name="Star" size={12} />
                  </div>
                </div>
              )}

              {/* Hover Arrow */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                  <Icon name="ArrowRight" size={20} color="white" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Categories */}
        <div className="text-center mt-8">
          <Link to="/product-collection-grid">
            <button className="font-body font-medium text-primary hover:text-primary/80 transition-colors duration-200 inline-flex items-center space-x-2">
              <span>View All Products</span>
              <Icon name="ArrowRight" size={16} />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CategoryTiles;