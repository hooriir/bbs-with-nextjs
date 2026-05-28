import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'
import React from 'react'
import { BBSData } from "@/app/types/types";

interface BBSDataProps {
  bbsData: BBSData
}

const BBSCard = ({bbsData}: BBSDataProps) => {

  const {id, title, content, createAt, username} = bbsData

    return (
      <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>
          {username}
        </CardDescription>
      </CardHeader>
      <CardContent>{content}</CardContent>
      <CardFooter className="flex-col gap-2">
        <Link href={`/bbs-posts/${id}`}>Read More</Link>
      </CardFooter>
    </Card>

    )
}

export default BBSCard