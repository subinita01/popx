import React from 'react';
import PropTypes from 'prop-types';

const Layout = ({ children }) => {
  const layoutStyle = {
    position: 'relative',
    width: '375px',
    height: '812px',
    backgroundColor: '#F7F8F9',
    overflow: 'hidden',
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    borderRadius: '20px'
  };

  return <div style={layoutStyle}>{children}</div>;
};

Layout.propTypes = {
  children: PropTypes.node.isRequired,
};

export default Layout;