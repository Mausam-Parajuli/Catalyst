'use client'

import React, { ReactNode } from 'react'

type ContainerProps = {
  children: ReactNode
}

const Container: React.FC<ContainerProps> = ({ children }) => {
  return <div className="min-h-screen flex items-center justify-center px-4">{children}</div>
}

export default Container
