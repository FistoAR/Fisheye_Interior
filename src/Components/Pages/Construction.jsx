import React from 'react'
import Navbar from '../Navbar/Navbar';
import Const from '../Const/Const';
import './Construction.css'
import ConstAbt from '../ConstAbt/ConstAbt';
import ConstList from '../ConstList/ConstList';
import Project from '../Project/Project'
import LetsTalk from '../LetsTalk/LetsTalk'

const Construction = () => {
  return (
    <div className='const'>
        <Navbar />
        <Const />
        <ConstAbt />
        <ConstList />
        <Project />
        <LetsTalk />
    </div>
  )
}

export default Construction