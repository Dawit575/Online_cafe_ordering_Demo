import React from 'react'
import './MenuList.css';
import MenuItem from '../MenuItem/MenuItem';


function MenuList({ item }) {

    if (item.length === 0) {
        return <p className="empty-item">Item is not found</p>;
    }

    return (
        <div className="item-list">
            {
                item.map((i) => (
                    <div key={i.id}>
                        <MenuItem item={i} />
                    </div>
                ))
            }
        </div>
    );
}

export default MenuList