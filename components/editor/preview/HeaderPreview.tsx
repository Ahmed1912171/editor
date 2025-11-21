import type { Theme } from '@/types/theme';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Image, Platform, StyleSheet, Text, TouchableOpacity, useWindowDimensions, View } from 'react-native';

interface HeaderPreviewProps {
  theme: Theme;
}

export function HeaderPreview({ theme }: HeaderPreviewProps) {
  const { width } = useWindowDimensions();
  const [menuOpen, setMenuOpen] = useState(false);
  const isMobile = width < 768;
  const isLaptop = width >= 1024; // Laptop and desktop screens (1024px and above)
  const header = theme.settings.header;


  const menuItems = header.menuItems
    .split(',')
    .map((item) => item.trim())
    .filter((item) => item.length > 0);

  // Get dynamic logo size from header settings - default to 24
  const logoSize = header.logoSize || 24;

  const renderDesktopHeader = () => {
    if (header.stacked) {
      // Stacked header: logo on top, menu below
      return (
        <View style={styles.stackedContainer}>
          {/* Logo row */}
          <View style={[styles.headerRow, { justifyContent: 'center' }]}>
            {header.logo ? (
              <Image 
                source={{ uri: header.logo }} 
                style={{ height: logoSize, width: logoSize * 3, maxWidth: '100%' }} 
                resizeMode="contain"
              />
            ) : (
              <Text style={[styles.logoText, { color: header.textColor, fontSize: logoSize }]}>
                {header.logoText || 'Hazans'}
              </Text>
            )}
          </View>
          {/* Menu row */}
          <View style={[styles.headerRow, { justifyContent: 'center' }]}>
            <View style={styles.menuContainer}>
              {menuItems.map((item, index) => (
                <TouchableOpacity key={index} style={styles.menuItem}>
                  <Text style={[styles.menuText, { color: header.textColor }]}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      );
    }

    // Single row header
    return (
      <View style={styles.headerRow}>
        {/* Left section - Logo left or Menu left (only when logo is not center) */}
        {header.logoPosition !== 'center' && (
          <View style={styles.leftSection}>
            {header.logoPosition === 'left' && (
              <>
                {header.logo ? (
                <Image 
                  source={{ uri: header.logo }} 
                    style={{ height: logoSize, width: logoSize * 3, maxWidth: '100%' }}
                  resizeMode="contain"
                  />
                ) : (
                  <Text style={[styles.logoText, { color: header.textColor, fontSize: logoSize }]}>
                    {header.logoText || 'Hazans'}
                  </Text>
                )}
              </>
            )}
            {/* Header 3: Menu on left (only on smaller screens, on laptop it's centered) */}
            {header.menuPosition === 'left' && header.logoPosition === 'right' && !isLaptop && (
              <>
                <View style={styles.menuContainer}>
                  {menuItems.map((item, index) => (
                    <TouchableOpacity key={index} style={styles.menuItem}>
                      <Text style={[styles.menuText, { color: header.textColor }]}>{item}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
                {/* Search and Cart Icons */}
                {(header.showSearch || header.showCart) && (
                  <View style={styles.iconContainer}>
                    {header.showSearch && (
                      <TouchableOpacity style={styles.iconButton}>
                        <Ionicons name="search" size={22} color={header.textColor} />
                      </TouchableOpacity>
                    )}
                    {header.showCart && (
                      <TouchableOpacity style={styles.iconButton}>
                        <Ionicons name="cart-outline" size={22} color={header.textColor} />
                      </TouchableOpacity>
                    )}
                  </View>
                )}
              </>
            )}
            {/* Header 3 on laptop: Icons on left, logo on right, menu centered */}
            {header.menuPosition === 'left' && header.logoPosition === 'right' && isLaptop && (
              <>
                {/* Search and Cart Icons on left for Header 3 on laptop */}
                {(header.showSearch || header.showCart) && (
                  <View style={styles.iconContainer}>
                    {header.showSearch && (
                      <TouchableOpacity style={styles.iconButton}>
                        <Ionicons name="search" size={22} color={header.textColor} />
                      </TouchableOpacity>
                    )}
                    {header.showCart && (
                      <TouchableOpacity style={styles.iconButton}>
                        <Ionicons name="cart-outline" size={22} color={header.textColor} />
                      </TouchableOpacity>
                    )}
                  </View>
                )}
              </>
            )}
          </View>
        )}

        {/* Header 2 on laptop: Menu on left when logo is center */}
        {header.logoPosition === 'center' && header.menuPosition === 'right' && isLaptop && (
          <View style={styles.leftSection}>
            <View style={styles.menuContainer}>
              {menuItems.map((item, index) => (
                <TouchableOpacity key={index} style={styles.menuItem}>
                  <Text style={[styles.menuText, { color: header.textColor }]}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Center section - Logo center or Menu center (when logo is not center) */}
        <View style={styles.centerSection}>
          {header.logoPosition === 'center' && (
            <>
              {header.logo ? (
              <Image 
                source={{ uri: header.logo }} 
                  style={{ height: logoSize, width: logoSize * 3, maxWidth: '100%' }}
                resizeMode="contain"
                />
              ) : (
                <Text style={[styles.logoText, { color: header.textColor, fontSize: logoSize }]}>
                  {header.logoText || 'Hazans'}
                </Text>
              )}
            </>
          )}
          {/* Menu center - when explicitly set to center OR on laptop screens for Header 1 & 3 (not Header 2) */}
          {((header.menuPosition === 'center' && header.logoPosition !== 'center') ||
            (isLaptop && 
             ((header.logoPosition === 'left' && header.menuPosition === 'right') ||
              (header.logoPosition === 'right' && header.menuPosition === 'left')))) && (
            <View style={styles.menuContainer}>
              {menuItems.map((item, index) => (
                <TouchableOpacity key={index} style={styles.menuItem}>
                  <Text style={[styles.menuText, { color: header.textColor }]}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Right section - Logo right or Menu right (only when logo is not center) */}
        {header.logoPosition !== 'center' && (
          <View style={styles.rightSection}>
            {header.logoPosition === 'right' && (
              <>
                {header.logo ? (
                <Image 
                  source={{ uri: header.logo }} 
                    style={{ height: logoSize, width: logoSize * 3, maxWidth: '100%' }}
                  resizeMode="contain"
                  />
                ) : (
                  <Text style={[styles.logoText, { color: header.textColor, fontSize: logoSize }]}>
                    {header.logoText || 'Hazans'}
                  </Text>
                )}
              </>
            )}
            {/* Icons on right for Header 1 when menu is centered on laptop, or menu on right for smaller screens */}
            {((header.logoPosition === 'left' && header.menuPosition === 'right' && isLaptop) ||
              (header.menuPosition === 'right' && header.logoPosition === 'left' && !isLaptop)) && (
              <>
                {/* Search and Cart Icons */}
                {(header.showSearch || header.showCart) && (
                  <View style={styles.iconContainer}>
                    {header.showSearch && (
                      <TouchableOpacity style={styles.iconButton}>
                        <Ionicons name="search" size={22} color={header.textColor} />
                      </TouchableOpacity>
                    )}
                    {header.showCart && (
                      <TouchableOpacity style={styles.iconButton}>
                        <Ionicons name="cart-outline" size={22} color={header.textColor} />
                      </TouchableOpacity>
                    )}
                  </View>
                )}
              </>
            )}
            {/* Header 1: Menu on right (only on smaller screens, on laptop it's centered) */}
            {header.menuPosition === 'right' && header.logoPosition === 'left' && !isLaptop && (
              <>
                <View style={styles.menuContainer}>
                  {menuItems.map((item, index) => (
                    <TouchableOpacity key={index} style={styles.menuItem}>
                      <Text style={[styles.menuText, { color: header.textColor }]}>{item}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </>
            )}
          </View>
        )}
        
        {/* Menu on right when logo is center (smaller screens) OR icons only on laptop */}
        {header.logoPosition === 'center' && (
          <View style={styles.rightSection}>
            {/* Menu on right for smaller screens */}
            {!isLaptop && (
              <View style={styles.menuContainer}>
                {menuItems.map((item, index) => (
                  <TouchableOpacity key={index} style={styles.menuItem}>
                    <Text style={[styles.menuText, { color: header.textColor }]}>{item}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
            {/* Search and Cart Icons - always on right for Header 2 */}
            {(header.showSearch || header.showCart) && (
              <View style={styles.iconContainer}>
                {header.showSearch && (
                  <TouchableOpacity style={styles.iconButton}>
                    <Ionicons name="search" size={22} color={header.textColor} />
                  </TouchableOpacity>
                )}
                {header.showCart && (
                  <TouchableOpacity style={styles.iconButton}>
                    <Ionicons name="cart-outline" size={22} color={header.textColor} />
                  </TouchableOpacity>
                )}
              </View>
            )}
          </View>
        )}
      </View>
    );
  };

  const renderMobileHeader = () => {
    return (
      <>
        <View style={styles.headerRow}>
          {/* Left: Logo or Menu button (no menu when logo is center) */}
          <View style={styles.mobileLeft}>
          {header.logoPosition === 'left' ? (
            <>
              {header.logo ? (
              <Image 
                source={{ uri: header.logo }} 
                  style={{ height: logoSize, width: logoSize * 3, maxWidth: '100%' }}
                resizeMode="contain"
                />
              ) : (
                <Text style={[styles.logoText, { color: header.textColor, fontSize: logoSize }]}>
                  {header.logoText || 'Hazans'}
                </Text>
              )}
            </>
          ) : header.logoPosition !== 'center' ? (
              <>
                <TouchableOpacity onPress={() => setMenuOpen(!menuOpen)}>
                  <Ionicons name="menu" size={24} color={header.textColor} />
                </TouchableOpacity>
                {/* Search and Cart Icons on left when menu button is on left */}
                {(header.showSearch || header.showCart) && (
                  <View style={styles.iconContainer}>
                    {header.showSearch && (
                      <TouchableOpacity style={styles.iconButton}>
                        <Ionicons name="search" size={22} color={header.textColor} />
                      </TouchableOpacity>
                    )}
                    {header.showCart && (
                      <TouchableOpacity style={styles.iconButton}>
                        <Ionicons name="cart-outline" size={22} color={header.textColor} />
                      </TouchableOpacity>
                    )}
                  </View>
                )}
              </>
            ) : null}
          </View>

          {/* Center: Logo if centered */}
          {header.logoPosition === 'center' && (
            <View style={styles.mobileCenter}>
              {header.logo ? (
              <Image 
                source={{ uri: header.logo }} 
                  style={{ height: logoSize, width: logoSize * 3, maxWidth: '100%' }}
                resizeMode="contain"
                />
              ) : (
                <Text style={[styles.logoText, { color: header.textColor, fontSize: logoSize }]}>
                  {header.logoText || 'Hazans'}
                </Text>
              )}
            </View>
          )}

          {/* Right: Menu button or Logo (always show menu button when logo is center) */}
          <View style={styles.mobileRight}>
          {header.logoPosition === 'right' ? (
            <>
              {header.logo ? (
              <Image 
                source={{ uri: header.logo }} 
                  style={{ height: logoSize, width: logoSize * 3, maxWidth: '100%' }}
                resizeMode="contain"
                />
              ) : (
                <Text style={[styles.logoText, { color: header.textColor, fontSize: logoSize }]}>
                  {header.logoText || 'Hazans'}
                </Text>
              )}
            </>
          ) : (
              <>
                {/* Search and Cart Icons - on the left of menu when logo is left */}
                {(header.showSearch || header.showCart) && (
                  <View style={styles.iconContainer}>
                    {header.showSearch && (
                      <TouchableOpacity style={styles.iconButton}>
                        <Ionicons name="search" size={22} color={header.textColor} />
                      </TouchableOpacity>
                    )}
                    {header.showCart && (
                      <TouchableOpacity style={styles.iconButton}>
                        <Ionicons name="cart-outline" size={22} color={header.textColor} />
                      </TouchableOpacity>
                    )}
                  </View>
                )}
                <TouchableOpacity onPress={() => setMenuOpen(!menuOpen)}>
                  <Ionicons name="menu" size={24} color={header.textColor} />
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>

        {/* Mobile menu dropdown */}
        {menuOpen && (
          <View style={[styles.mobileMenu, { backgroundColor: header.backgroundColor }]}>
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.mobileMenuItem,
                  index === menuItems.length - 1 && styles.mobileMenuItemLast,
                ]}
                onPress={() => setMenuOpen(false)}
              >
                <Text style={[styles.mobileMenuText, { color: header.textColor }]}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </>
    );
  };

  return (
    <View
      style={[
        styles.header,
        {
          backgroundColor: header.backgroundColor,
          ...Platform.select({
            web: header.sticky
              ? {
                  position: 'sticky' as any,
                  top: 0,
                  zIndex: 1000,
                }
              : {},
          }),
        },
      ]}
    >
      {isMobile ? renderMobileHeader() : renderDesktopHeader()}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    width: '100%',
    paddingHorizontal: 16,
    paddingVertical: 12,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
      web: {
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      },
    }),
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    // Height adjusts automatically based on logo size via alignItems: 'center'
    // No fixed height constraints to allow logo to control header height
  },
  stackedContainer: {
    width: '100%',
    gap: 12,
  },
  leftSection: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 16,
  },
  centerSection: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: -1,
  },
  rightSection: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 16,
    paddingLeft: 16,
  },
  mobileLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  mobileCenter: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mobileRight: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  logo: {
    backgroundColor: 'transparent',
    // Ensure images have minimum dimensions to render
    minHeight: 16,
    minWidth: 40,
    // Width will scale proportionally with height via resizeMode: 'contain'
  },
  logoText: {
    // Dynamic fontSize will be applied via inline style based on header.logoSize
    fontWeight: '700',
    letterSpacing: 1,
  },
  menuContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    flexWrap: 'wrap',
  },
  menuItem: {
    paddingVertical: 4,
  },
  menuText: {
    fontSize: 14,
    fontWeight: '500',
  },
  mobileMenu: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginTop: 8,
    borderRadius: 8,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
      web: {
        boxShadow: '0 4px 8px rgba(0,0,0,0.15)',
      },
    }),
  },
  mobileMenuItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  mobileMenuItemLast: {
    borderBottomWidth: 0,
  },
  mobileMenuText: {
    fontSize: 16,
    fontWeight: '500',
  },
  iconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginLeft: 16,
    marginRight: 16,
  },
  iconButton: {
    padding: 4,
  },
});

